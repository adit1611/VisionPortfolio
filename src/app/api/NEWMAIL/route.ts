import { NextResponse } from "next/server";
import { sendMailjetEmail } from "@/lib/MailShow";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const socialmedia =
      typeof body.socialmedia === "string" ? body.socialmedia.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !EMAIL_REGEX.test(email) || !message) {
      return NextResponse.json(
        { error: "Please fill in a valid name, email, and message." },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 150 ||
      socialmedia.length > 150 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    await sendMailjetEmail({ name, email, socialmedia, message });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send your query. Please try again later." },
      { status: 500 }
    );
  }
}