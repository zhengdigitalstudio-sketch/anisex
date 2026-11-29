import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

// Returns the full post (incl. content) for the editor. The list endpoint
// omits `content` to keep responses small, so the CMS fetches it per post
// when opening the edit form.
export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const post = await db.blogPost.findUnique({ where: { id } });
    if (!post) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ post });
  } catch (error) {
    console.error("GET /api/blog/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memuat artikel." },
      { status: 500 }
    );
  }
}

type UpdatePayload = {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  image?: string;
  category?: string;
  publishedAt?: string | null;
};

/**
 * If the given image URL points to an uploaded image stored in the DB,
 * remove it when no other product OR blog post still references it.
 * (Blog and products share the ProductImage table, so both must be checked
 * before deleting — otherwise deleting one entry could break the other.)
 */
async function cleanupOrphanImage(imageUrl: string | null | undefined) {
  if (!imageUrl || !imageUrl.startsWith("/api/images/")) return;
  const imageId = imageUrl.split("/").pop();
  if (!imageId) return;
  try {
    const [productUse, blogUse] = await Promise.all([
      db.product.count({ where: { image: imageUrl } }),
      db.blogPost.count({ where: { image: imageUrl } }),
    ]);
    if (productUse === 0 && blogUse === 0) {
      await db.productImage.delete({ where: { id: imageId } });
    }
  } catch (err) {
    console.warn("cleanupOrphanImage failed:", err);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as UpdatePayload;

    const existing = await db.blogPost.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 }
      );
    }

    const data: {
      title?: string;
      slug?: string;
      excerpt?: string;
      content?: string;
      image?: string;
      category?: string;
      publishedAt?: Date;
    } = {};

    if (body.title !== undefined) {
      const title = body.title.trim();
      if (title.length < 2) {
        return NextResponse.json(
          { error: "Judul artikel wajib diisi (min. 2 karakter)." },
          { status: 400 }
        );
      }
      data.title = title;
    }

    if (body.slug !== undefined) {
      const slug = slugify(body.slug.trim());
      if (!slug) {
        return NextResponse.json(
          { error: "Slug tidak valid." },
          { status: 400 }
        );
      }
      if (slug !== existing.slug) {
        const clash = await db.blogPost.findUnique({ where: { slug } });
        if (clash) {
          return NextResponse.json(
            { error: "Slug sudah dipakai artikel lain." },
            { status: 409 }
          );
        }
      }
      data.slug = slug;
    }

    if (body.excerpt !== undefined) data.excerpt = body.excerpt.trim();
    if (body.content !== undefined) {
      const content = body.content.trim();
      if (content.length < 1) {
        return NextResponse.json(
          { error: "Isi artikel tidak boleh kosong." },
          { status: 400 }
        );
      }
      data.content = content;
    }
    if (body.image !== undefined) data.image = body.image.trim();
    if (body.category !== undefined) {
      data.category = body.category.trim() || "Artikel";
    }
    if (body.publishedAt !== undefined) {
      data.publishedAt = body.publishedAt
        ? new Date(body.publishedAt)
        : new Date();
    }

    const oldImage = existing.image;
    const updated = await db.blogPost.update({ where: { id }, data });

    if (data.image !== undefined && data.image !== oldImage) {
      await cleanupOrphanImage(oldImage);
    }

    return NextResponse.json({
      success: true,
      post: updated,
      message: "Artikel berhasil diperbarui.",
    });
  } catch (error) {
    console.error("PATCH /api/blog/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui artikel." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    const existing = await db.blogPost.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 }
      );
    }

    await db.blogPost.delete({ where: { id } });
    await cleanupOrphanImage(existing.image);

    return NextResponse.json({
      success: true,
      message: "Artikel berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE /api/blog/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus artikel." },
      { status: 500 }
    );
  }
}
