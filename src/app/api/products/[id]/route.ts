import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { loadSiteContent } from "@/lib/load-site-content";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * If the given image URL points to an uploaded image stored in the DB,
 * remove it when no other product still references it.
 */
async function cleanupOrphanImage(imageUrl: string | null | undefined) {
  if (!imageUrl || !imageUrl.startsWith("/api/images/")) return;
  const imageId = imageUrl.split("/").pop();
  if (!imageId) return;
  try {
    const stillUsed = await db.product.count({ where: { image: imageUrl } });
    if (stillUsed === 0) {
      await db.productImage.delete({ where: { id: imageId } });
    }
  } catch (err) {
    console.warn("cleanupOrphanImage failed:", err);
  }
}

type ProductPayload = {
  name?: string;
  category?: string;
  image?: string;
  sortOrder?: number;
};

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as ProductPayload;

    const existing = await db.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    const data: {
      name?: string;
      category?: string;
      image?: string;
      sortOrder?: number;
    } = {};

    if (body.name !== undefined) {
      const name = body.name.trim();
      if (name.length < 2) {
        return NextResponse.json(
          { error: "Nama produk wajib diisi (min. 2 karakter)." },
          { status: 400 }
        );
      }
      data.name = name;
    }

    if (body.category !== undefined) {
      const category = body.category.trim();
      const validSlugs = (await loadSiteContent()).categories.map((c) => c.slug);
      if (!validSlugs.includes(category)) {
        return NextResponse.json(
          { error: "Kategori produk tidak valid." },
          { status: 400 }
        );
      }
      data.category = category;
    }

    if (body.image !== undefined) {
      const image = body.image.trim();
      if (!image) {
        return NextResponse.json(
          { error: "Gambar produk wajib diisi." },
          { status: 400 }
        );
      }
      data.image = image;
    }

    const oldImage = existing.image;

    if (typeof body.sortOrder === "number") {
      data.sortOrder = body.sortOrder;
    }

    const updated = await db.product.update({ where: { id }, data });

    // Old uploaded image is no longer referenced -> remove it from the DB.
    if (data.image && data.image !== oldImage) {
      await cleanupOrphanImage(oldImage);
    }

    return NextResponse.json({
      success: true,
      product: updated,
      message: "Produk berhasil diperbarui.",
    });
  } catch (error) {
    console.error("PATCH /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui produk." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    const existing = await db.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    await db.product.delete({ where: { id } });
    await cleanupOrphanImage(existing.image);

    return NextResponse.json({
      success: true,
      message: "Produk berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus produk." },
      { status: 500 }
    );
  }
}
