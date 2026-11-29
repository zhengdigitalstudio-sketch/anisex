import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { passcode?: string };
    const passcode = body.passcode?.trim() ?? "";
    const expected = process.env.ADMIN_PASSCODE || "admin123";

    if (!passcode) {
      return NextResponse.json(
        { error: "Passcode wajib diisi." },
        { status: 400 }
      );
    }

    if (passcode !== expected) {
      return NextResponse.json(
        { error: "Passcode salah. Coba lagi." },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("POST /api/admin/auth error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan. Coba lagi." },
      { status: 500 }
    );
  }
}
