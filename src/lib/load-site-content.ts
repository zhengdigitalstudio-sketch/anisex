import { db } from "@/lib/db";
import { mergeSiteContent, type SiteContent } from "@/lib/site-data";

/**
 * Server-side helper: read the singleton SiteContent row from the DB and
 * deep-merge it over the hardcoded defaults. Used by the homepage (server
 * component) so the first paint already reflects CMS edits — no flash of
 * default content. Always returns a full SiteContent object (defaults if the
 * row is missing or corrupt), so the site never breaks.
 */
export async function loadSiteContent(): Promise<SiteContent> {
  try {
    const row = await db.siteContent.findUnique({ where: { id: "site" } });
    if (!row || !row.data) return mergeSiteContent({});
    let parsed: unknown;
    try {
      parsed = JSON.parse(row.data);
    } catch {
      parsed = {};
    }
    return mergeSiteContent(parsed);
  } catch (error) {
    console.error("loadSiteContent failed, using defaults:", error);
    return mergeSiteContent({});
  }
}
