import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ensureSiteContentTable } from "@/lib/load-site-content";
import { mergeSiteContent, sanitizeNavItems } from "@/lib/site-data";

export const dynamic = "force-dynamic";

function looksLikeMissingTable(error: unknown): boolean {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    msg.includes("does not exist") ||
    msg.includes("no such table") ||
    msg.includes("sitecontent")
  );
}

function readRow() {
  return db.siteContent.findUnique({ where: { id: "site" } });
}

// Pull the category slugs out of a (possibly partial) content object.
function extractCategorySlugs(content: unknown): string[] {
  if (!content || typeof content !== "object") return [];
  const cats = (content as { categories?: unknown }).categories;
  if (!Array.isArray(cats)) return [];
  return cats
    .map((c) =>
      c && typeof c === "object" && "slug" in c
        ? String((c as { slug: unknown }).slug)
        : ""
    )
    .filter(Boolean);
}

// Returns the full editable site content, deep-merged over the hardcoded
// defaults. Self-heals the table on first access if it does not exist yet.
export async function GET() {
  try {
    const row = await readRow();
    let parsed: unknown = {};
    if (row?.data) {
      try {
        parsed = JSON.parse(row.data);
      } catch {
        parsed = {};
      }
    }
    return NextResponse.json({ content: mergeSiteContent(parsed) });
  } catch (error) {
    console.error("GET /api/site-content error:", error);
    if (looksLikeMissingTable(error)) {
      await ensureSiteContentTable();
      try {
        const row = await readRow();
        let parsed: unknown = {};
        if (row?.data) {
          try {
            parsed = JSON.parse(row.data);
          } catch {
            parsed = {};
          }
        }
        return NextResponse.json({ content: mergeSiteContent(parsed) });
      } catch (e2) {
        console.error("GET /api/site-content retry failed:", e2);
      }
    }
    return NextResponse.json({ content: mergeSiteContent({}) });
  }
}

// Saves the full content object (sent by the CMS) as a JSON string in the
// singleton row. When a product category has been removed, any products still
// assigned to it are reassigned to the first remaining category so they never
// disappear. Self-heals the table on first save if it does not exist.
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Payload konten tidak valid." },
        { status: 400 }
      );
    }
    // Blog sudah dihapus dari situs; tab CMS lama yang masih terbuka bisa
    // menyimpan draft ber-item "Blog" kembali. Cuci navbar sebelum disimpan.
    if (body.navbar && Array.isArray(body.navbar.items)) {
      body.navbar.items = sanitizeNavItems(body.navbar.items);
    }
    const data = JSON.stringify(body);

    // Detect removed categories and reassign their products before saving.
    let prevSlugs: string[] = [];
    try {
      const prev = await readRow();
      if (prev?.data) {
        try {
          prevSlugs = extractCategorySlugs(JSON.parse(prev.data));
        } catch {
          prevSlugs = [];
        }
      }
    } catch {
      prevSlugs = [];
    }
    const newSlugs = extractCategorySlugs(body);
    const removedSlugs = prevSlugs.filter((s) => !newSlugs.includes(s));
    let reassigned = 0;
    if (removedSlugs.length && newSlugs.length) {
      const fallback = newSlugs[0];
      try {
        const result = await db.product.updateMany({
          where: { category: { in: removedSlugs } },
          data: { category: fallback },
        });
        reassigned = result.count;
      } catch (e) {
        console.warn("product reassign failed:", e);
      }
    }

    try {
      await db.siteContent.upsert({
        where: { id: "site" },
        create: { id: "site", data },
        update: { data },
      });
      return NextResponse.json({
        success: true,
        content: mergeSiteContent(body),
        reassigned,
        removedCategories: removedSlugs,
      });
    } catch (upsertError) {
      if (looksLikeMissingTable(upsertError)) {
        await ensureSiteContentTable();
        await db.siteContent.upsert({
          where: { id: "site" },
          create: { id: "site", data },
          update: { data },
        });
        return NextResponse.json({
          success: true,
          content: mergeSiteContent(body),
          reassigned,
          removedCategories: removedSlugs,
        });
      }
      throw upsertError;
    }
  } catch (error) {
    console.error("PATCH /api/site-content error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan konten situs." },
      { status: 500 }
    );
  }
}
