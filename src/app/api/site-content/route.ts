import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ensureSiteContentTable } from "@/lib/load-site-content";
import { mergeSiteContent } from "@/lib/site-data";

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
// singleton row. Self-heals the table on first save if it does not exist.
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Payload konten tidak valid." },
        { status: 400 }
      );
    }
    const data = JSON.stringify(body);

    try {
      await db.siteContent.upsert({
        where: { id: "site" },
        create: { id: "site", data },
        update: { data },
      });
      return NextResponse.json({ success: true, content: mergeSiteContent(body) });
    } catch (upsertError) {
      if (looksLikeMissingTable(upsertError)) {
        await ensureSiteContentTable();
        await db.siteContent.upsert({
          where: { id: "site" },
          create: { id: "site", data },
          update: { data },
        });
        return NextResponse.json({ success: true, content: mergeSiteContent(body) });
      }
      throw upsertError;
    }
  } catch (error) {
    console.error("PATCH /api/site-content error:", error);
    return NextResponse.json(
      {
        error: "Gagal menyimpan konten situs.",
        debug: error instanceof Error ? error.message : String(error),
        code: typeof error === "object" && error && "code" in error ? (error as { code: string }).code : undefined,
      },
      { status: 500 }
    );
  }
}
