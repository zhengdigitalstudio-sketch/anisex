/**
 * Push database lokal (db/custom.db) ke Turso.
 *
 * Pakai:
 *   TURSO_DATABASE_URL=libsql://... TURSO_AUTH_TOKEN=... bun run scripts/push-to-turso.ts
 *
 * Membuat tabel (kalau belum ada), lalu menyalin semua data
 * (Product, ProductImage, BlogPost, ContactMessage) ke Turso.
 * Aman dijalankan ulang: tabel dibersihkan dulu sebelum diisi.
 */
import { createClient, type InValue } from "@libsql/client";
import path from "path";

const remoteUrl = process.env.TURSO_DATABASE_URL;
const remoteToken = process.env.TURSO_AUTH_TOKEN;

if (!remoteUrl || !remoteToken) {
  console.error(
    "ERROR: Set dulu TURSO_DATABASE_URL dan TURSO_AUTH_TOKEN, contoh:\n" +
      "  TURSO_DATABASE_URL=libsql://... TURSO_AUTH_TOKEN=... bun run scripts/push-to-turso.ts"
  );
  process.exit(1);
}

const local = createClient({
  url: "file:" + path.resolve(import.meta.dir, "../db/custom.db"),
});
const remote = createClient({ url: remoteUrl, authToken: remoteToken });

const DDL = `
CREATE TABLE IF NOT EXISTS "Product" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS "ProductImage" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "mimeType" TEXT NOT NULL,
  "size" INTEGER NOT NULL,
  "data" BLOB NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS "BlogPost" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "excerpt" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "category" TEXT NOT NULL DEFAULT 'Artikel',
  "publishedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS "ContactMessage" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "company" TEXT,
  "subject" TEXT,
  "message" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS "BlogPost_slug_key" ON "BlogPost"("slug");
`;

const TABLES = ["Product", "ProductImage", "BlogPost", "ContactMessage"] as const;

async function main() {
  console.log("Membuat tabel di Turso...");
  await remote.executeMultiple(DDL);
  console.log("Tabel siap.");

  for (const table of TABLES) {
    // Bersihkan dulu biar idempotent (bisa dijalankan ulang tanpa duplikat).
    await remote.execute(`DELETE FROM "${table}"`);

    const result = await local.execute(`SELECT * FROM "${table}"`);
    if (result.rows.length === 0) {
      console.log(`${table}: kosong, dilewati.`);
      continue;
    }

    const cols = result.columns.map((c) => `"${c}"`).join(", ");
    const placeholders = result.columns.map(() => "?").join(", ");
    const insertSql = `INSERT INTO "${table}" (${cols}) VALUES (${placeholders})`;

    const statements = result.rows.map((row) => ({
      sql: insertSql,
      args: result.columns.map((c) => row[c] as InValue),
    }));

    await remote.batch(statements, "write");
    console.log(`${table}: ${result.rows.length} baris terkirim.`);
  }

  // Ringkasan akhir
  console.log("\n--- Verifikasi ---");
  for (const table of TABLES) {
    const n = await remote.execute(`SELECT COUNT(*) AS n FROM "${table}"`);
    console.log(`${table}: ${n.rows[0].n} baris di Turso.`);
  }
  console.log("\nSelesai! Data lokal sudah ada di Turso.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Gagal:", err.message ?? err);
    process.exit(1);
  });
