import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

// Keep under Vercel's 4.5MB serverless response limit.
const MAX_SIZE = 4 * 1024 * 1024; // 4MB

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "File gambar wajib dipilih." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES[file.type]) {
      return NextResponse.json(
        { error: "Format tidak didukung. Gunakan JPG, PNG, WebP, atau GIF." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 4MB." },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());

    // Store the image bytes in the database so uploads survive on serverless
    // hosts (Vercel). Served back via GET /api/images/[id].
    const image = await db.productImage.create({
      data: {
        mimeType: file.type,
        size: bytes.length,
        data: bytes,
      },
    });

    return NextResponse.json({
      success: true,
      url: `/api/images/${image.id}`,
    });
  } catch (error) {
    console.error("POST /api/upload error:", error);
    return NextResponse.json(
      { error: "Gagal mengunggah gambar. Coba lagi." },
      { status: 500 }
    );
  }
}
