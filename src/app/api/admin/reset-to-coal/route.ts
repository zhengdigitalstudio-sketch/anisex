import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { db } from "@/lib/db";
import { PRODUCT_CATEGORIES, STATS } from "@/lib/site-data";

export const dynamic = "force-dynamic";

// One-off production reset, runnable from the deployed server (which holds the
// Turso credentials). Gated by the same CMS password (bcrypt vs
// CMS_PASSWORD_HASH) so only an admin can trigger it. Clears every product,
// product image and blog post, then sets the three coal categories + hero stats,
// preserving other site-content the admin edited. Mirrors scripts/reset-to-coal.ts.
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      passcode?: string;
    };
    const passcode = body.passcode ?? "";
    const hash = process.env.CMS_PASSWORD_HASH;

    if (!hash) {
      return NextResponse.json(
        {
          error:
            "Password CMS belum dikonfigurasi. Set env CMS_PASSWORD_HASH (lihat scripts/hash-password.mjs).",
        },
        { status: 503 }
      );
    }
    if (!passcode) {
      return NextResponse.json(
        { error: "Passcode wajib diisi." },
        { status: 400 }
      );
    }

    const ok = await compare(passcode, hash);
    if (!ok) {
      return NextResponse.json(
        { error: "Passcode salah. Reset ditolak." },
        { status: 401 }
      );
    }

    const products = await db.product.deleteMany({});
    const images = await db.productImage.deleteMany({});
    const posts = await db.blogPost.deleteMany({});

    const row = await db.siteContent.findUnique({ where: { id: "site" } });
    let stored: Record<string, unknown> = {};
    if (row?.data) {
      try {
        stored = JSON.parse(row.data) as Record<string, unknown>;
      } catch {
        stored = {};
      }
    }
    stored.categories = PRODUCT_CATEGORIES.map((c) => ({
      slug: c.slug,
      label: c.label,
      description: c.description,
      image: c.image,
    }));
    const hero = (stored.hero && typeof stored.hero === "object"
      ? { ...(stored.hero as Record<string, unknown>) }
      : {}) as Record<string, unknown>;
    hero.stats = STATS;
    stored.hero = hero;

    await db.siteContent.upsert({
      where: { id: "site" },
      create: { id: "site", data: JSON.stringify(stored) },
      update: { data: JSON.stringify(stored) },
    });

    return NextResponse.json({
      success: true,
      deleted: {
        products: products.count,
        images: images.count,
        posts: posts.count,
      },
      categories: PRODUCT_CATEGORIES.map((c) => c.slug),
    });
  } catch (error) {
    console.error("POST /api/admin/reset-to-coal error:", error);
    return NextResponse.json(
      { error: "Reset gagal.", detail: String(error) },
      { status: 500 }
    );
  }
}
