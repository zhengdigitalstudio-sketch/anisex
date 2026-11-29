import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

/**
 * Hybrid database client:
 * - On Vercel / cloud: set TURSO_DATABASE_URL + TURSO_AUTH_TOKEN -> uses Turso (libSQL).
 * - Local dev (no Turso env): falls back to local SQLite file (DATABASE_URL).
 * Both use the same Prisma API, so no other code needs to change.
 */
function createDbClient(): PrismaClient {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;
  const isProd = process.env.NODE_ENV === "production";
  const logLevels: ("query" | "error" | "warn")[] = isProd
    ? ["error", "warn"]
    : ["query"];

  if (tursoUrl && tursoToken) {
    // The adapter creates the libSQL client from this config internally.
    const adapter = new PrismaLibSQL({
      url: tursoUrl,
      authToken: tursoToken,
    });
    return new PrismaClient({ adapter, log: logLevels }) as PrismaClient;
  }

  return new PrismaClient({ log: logLevels });
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? createDbClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
