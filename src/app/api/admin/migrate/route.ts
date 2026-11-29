import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// One-time / maintenance migration endpoint. Protected by the admin
// passcode (same as the CMS gate). Creates the SiteContent table if it does
// not exist, using the exact Prisma-generated DDL. CREATE TABLE IF NOT EXISTS
// is strictly non-destructive — existing tables and data are never touched.
//
// Trigger manually after schema changes that add tables, e.g. for the
// SiteContent table on hosts where the build step does not run migrations.
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      passcode?: string;
    };
    const passcode = body.passcode?.trim() ?? "";
    const expected = process.env.ADMIN_PASSCODE || "admin123";
    if (!passcode || passcode !== expected) {
      return NextResponse.json({ error: "Passcode salah." }, { status: 401 });
    }

    await db.$executeRawUnsafe(
      `CREATE TABLE IF NOT EXISTS "SiteContent" ("id" TEXT NOT NULL PRIMARY KEY, "data" TEXT NOT NULL DEFAULT '{}', "updatedAt" DATETIME NOT NULL)`
    );

    return NextResponse.json({
      success: true,
      message: "SiteContent table ensured.",
    });
  } catch (error) {
    console.error("POST /api/admin/migrate error:", error);
    return NextResponse.json(
      {
        error: "Migrasi gagal: " + (error instanceof Error ? error.message : String(error)),
      },
      { status: 500 }
    );
  }
}
