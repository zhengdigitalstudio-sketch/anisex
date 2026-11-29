import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mergeSiteContent } from "@/lib/site-data";

export const dynamic = "force-dynamic";

// Returns the full editable site content, deep-merged over the hardcoded
// defaults. Even with an empty/corrupt DB row the site gets valid content.
export async function GET() {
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
    return NextResponse.json({ content: mergeSiteContent(parsed) });
  } catch (error) {
    console.error("GET /api/site-content error:", error);
    return NextResponse.json({ content: mergeSiteContent({}) });
  }
}

// Saves the full content object (sent by the CMS) as a JSON string in the
// singleton row. GET merges over defaults, so old/partial data still resolves.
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
    await db.siteContent.upsert({
      where: { id: "site" },
      create: { id: "site", data },
      update: { data },
    });
    return NextResponse.json({ success: true, content: mergeSiteContent(body) });
  } catch (error) {
    console.error("PATCH /api/site-content error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan konten situs." },
      { status: 500 }
    );
  }
}
