import { NextResponse } from "next/server";
import { compare } from "bcryptjs";

export const dynamic = "force-dynamic";

// CMS authentication. The password is never stored in plain text: the env
// var CMS_PASSWORD_HASH holds a bcrypt hash (see scripts/hash-password.mjs to
// generate one). There is NO default password — if the env var is not set,
// the gate refuses with 503 so the CMS stays locked until an admin configures
// it. One successful login here unlocks every CMS area (Site Content, Articles,
// Products) because the /admin page gates once and renders them embedded.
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
