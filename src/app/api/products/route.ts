import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { loadSiteContent } from "@/lib/load-site-content";

export const dynamic = "force-dynamic";


export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
      select: {
        id: true,
        name: true,
        category: true,
        image: true,
      },
    });
    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

type ProductPayload = {
  name?: string;
  category?: string;
  image?: string;
  sortOrder?: number;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProductPayload;

    const name = body.name?.trim() ?? "";
    const category = body.category?.trim() ?? "";
    const image = body.image?.trim() ?? "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Nama produk wajib diisi (min. 2 karakter)." },
        { status: 400 }
      );
    }
    const validSlugs = (await loadSiteContent()).categories.map((c) => c.slug);
    if (!validSlugs.includes(category)) {
      return NextResponse.json(
        { error: "Kategori produk tidak valid." },
        { status: 400 }
      );
    }
    if (!image) {
      return NextResponse.json(
        { error: "Gambar produk wajib diisi." },
        { status: 400 }
      );
    }

    const last = await db.product.findFirst({
      where: { category },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });

    const created = await db.product.create({
      data: {
        name,
        category,
        image,
        sortOrder: typeof body.sortOrder === "number" ? body.sortOrder : (last?.sortOrder ?? 0) + 1,
      },
    });

    return NextResponse.json({
      success: true,
      product: created,
      message: "Produk berhasil ditambahkan.",
    });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan produk." },
      { status: 500 }
    );
  }
}
