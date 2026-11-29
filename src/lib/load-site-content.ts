import { db } from "@/lib/db";
import { mergeSiteContent, type SiteContent } from "@/lib/site-data";

const SITE_CONTENT_DDL = `CREATE TABLE IF NOT EXISTS "SiteContent" ("id" TEXT NOT NULL PRIMARY KEY, "data" TEXT NOT NULL DEFAULT '{}', "updatedAt" DATETIME NOT NULL)`;

/**
 * Ensure the SiteContent table exists. Idempotent + strictly non-destructive
 * (CREATE TABLE IF NOT EXISTS never touches other tables). Called as a
 * self-heal when a read/write fails with a "table does not exist" error,
 * which happens once after the schema gains the SiteContent model on hosts
 * that do not run build-time migrations.
 */
export async function ensureSiteContentTable(): Promise<void> {
  try {
    await db.$executeRawUnsafe(SITE_CONTENT_DDL);
  } catch (err) {
    console.warn("ensureSiteContentTable failed:", err);
  }
}

function looksLikeMissingTable(error: unknown): boolean {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    msg.includes("does not exist") ||
    msg.includes("no such table") ||
    msg.includes("sitecontent") ||
    msg.includes("prismaclientunknownrequesterror") ||
    msg.includes("prismaclientvalidationerror")
  );
}

/**
 * Server-side helper: read the singleton SiteContent row from the DB and
 * deep-merge it over the hardcoded defaults. Used by the homepage (server
 * component) so the first paint already reflects CMS edits — no flash of
 * default content. Always returns a full SiteContent object (defaults if the
 * row is missing or corrupt), so the site never breaks. Self-heals the table
 * on first access if it does not exist yet.
 */
export async function loadSiteContent(): Promise<SiteContent> {
  try {
    const row = await db.siteContent.findUnique({ where: { id: "site" } });
    let parsed: unknown = {};
    if (row?.data) {
      try {
        parsed = JSON.parse(row.data);
      } catch {
        parsed = {};
      }
    }
    return mergeSiteContent(parsed);
  } catch (error) {
    console.error("loadSiteContent read failed:", error);
    if (looksLikeMissingTable(error)) {
      await ensureSiteContentTable();
      try {
        const row = await db.siteContent.findUnique({ where: { id: "site" } });
        let parsed: unknown = {};
        if (row?.data) {
          try {
            parsed = JSON.parse(row.data);
          } catch {
            parsed = {};
          }
        }
        return mergeSiteContent(parsed);
      } catch (e2) {
        console.error("loadSiteContent retry failed:", e2);
      }
    }
    return mergeSiteContent({});
  }
}
