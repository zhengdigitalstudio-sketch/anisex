import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const image = await db.productImage.findUnique({ where: { id } });

    if (!image) {
      return NextResponse.json(
        { error: "Gambar tidak ditemukan." },
        { status: 404 }
      );
    }

    // Local SQLite returns Buffer, libSQL (Turso) returns Uint8Array.
    const bytes = Buffer.isBuffer(image.data)
      ? image.data
      : Buffer.from(image.data);

    return new Response(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": image.mimeType,
        "Content-Length": String(bytes.length),
        // Image content is immutable per id -> cache hard on browser + CDN.
        "Cache-Control":
          "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("GET /api/images/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memuat gambar." },
      { status: 500 }
    );
  }
}
