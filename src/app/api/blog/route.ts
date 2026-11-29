import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await db.blogPost.findMany({
      orderBy: { publishedAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        image: true,
        category: true,
        publishedAt: true,
      },
    });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/blog error:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog posts" },
      { status: 500 }
    );
  }
}

type CreatePayload = {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  image?: string;
  category?: string;
  publishedAt?: string;
};

// Derive a short plain-text summary from markdown content when the editor
// did not provide an explicit excerpt (mirrors how WordPress auto-generates
// an excerpt from the first lines of a post).
function deriveExcerpt(content: string): string {
  const text = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 160 ? `${text.slice(0, 157).trim()}...` : text;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreatePayload;

    const title = body.title?.trim() ?? "";
    const content = body.content?.trim() ?? "";

    if (title.length < 2) {
      return NextResponse.json(
        { error: "Judul artikel wajib diisi (min. 2 karakter)." },
        { status: 400 }
      );
    }
    if (content.length < 1) {
      return NextResponse.json(
        { error: "Isi artikel tidak boleh kosong." },
        { status: 400 }
      );
    }

    const category = body.category?.trim() || "Artikel";
    const excerpt = body.excerpt?.trim() || deriveExcerpt(content);
    const image = body.image?.trim() || "";
    const publishedAt = body.publishedAt
      ? new Date(body.publishedAt)
      : undefined;

    // Resolve a unique slug. Prefer an explicit editor value, otherwise
    // generate one from the title. On a collision (P2002) append -2, -3, ...
    // exactly like WordPress does for duplicate slugs.
    const baseSlug = slugify(body.slug?.trim() || title);
    if (!baseSlug) {
      return NextResponse.json(
        { error: "Slug tidak valid. Ubah judul atau slug." },
        { status: 400 }
      );
    }

    let slug = baseSlug;
    // Explicit type: a bare `= null` infers `null` and rejects the created post.
    let created: Awaited<ReturnType<typeof db.blogPost.create>> | null = null;
    for (let attempt = 1; attempt <= 6; attempt++) {
      try {
        created = await db.blogPost.create({
          data: {
            title,
            slug,
            excerpt,
            content,
            image,
            category,
            ...(publishedAt ? { publishedAt } : {}),
          },
        });
        break;
      } catch (err: unknown) {
        const code =
          err && typeof err === "object" && "code" in err
            ? (err as { code: string }).code
            : "";
        if (code !== "P2002") throw err;
        slug = attempt === 1 ? `${baseSlug}-2` : `${baseSlug}-${attempt + 1}`;
      }
    }

    if (!created) {
      return NextResponse.json(
        { error: "Slug sudah dipakai. Coba slug lain." },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      post: created,
      message: "Artikel berhasil ditambahkan.",
    });
  } catch (error) {
    console.error("POST /api/blog error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan artikel." },
      { status: 500 }
    );
  }
}
