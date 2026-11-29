// Build-time migration: ensure the SiteContent table exists in Turso.
//
// Runs during `next build` on Vercel, where TURSO_DATABASE_URL +
// TURSO_AUTH_TOKEN are available. Uses the exact DDL Prisma would generate
// (from `prisma migrate diff`), and CREATE TABLE IF NOT EXISTS so it is
// strictly non-destructive — it never touches the existing Product /
// BlogPost / ContactMessage tables or their data.
//
// Non-fatal: any error (missing env, connection, etc.) is logged and the
// build continues. Local builds have no TURSO env and skip entirely.
import { createClient } from "@libsql/client";

const tursoUrl = process.env.TURSO_DATABASE_URL;
const tursoToken = process.env.TURSO_AUTH_TOKEN;

if (!tursoUrl || !tursoToken) {
  console.log("[migrate] No TURSO env vars — skipping (local build).");
  process.exit(0);
}

const DDL = `CREATE TABLE IF NOT EXISTS "SiteContent" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "data" TEXT NOT NULL DEFAULT '{}',
  "updatedAt" DATETIME NOT NULL
)`;

try {
  const client = createClient({ url: tursoUrl, authToken: tursoToken });
  await client.execute(DDL);
  console.log("[migrate] SiteContent table ensured in Turso.");
  client.close();
} catch (e) {
  console.error("[migrate] non-fatal error:", e?.message || e);
}
process.exit(0);
