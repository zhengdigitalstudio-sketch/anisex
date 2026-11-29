import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Name is required (min. 2 characters)" },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "A valid email is required" },
        { status: 400 }
      );
    }
    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Message is required (min. 10 characters)" },
        { status: 400 }
      );
    }

    const saved = await db.contactMessage.create({
      data: {
        name,
        email,
        phone: body.phone?.trim() || null,
        company: body.company?.trim() || null,
        subject: body.subject?.trim() || null,
        message,
      },
    });

    return NextResponse.json({
      success: true,
      id: saved.id,
      message: "Your message has been received. We will contact you soon.",
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again." },
      { status: 500 }
    );
  }
}
