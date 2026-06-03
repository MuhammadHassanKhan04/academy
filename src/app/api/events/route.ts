import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateEventEmail, EventRegistrationData } from "@/lib/emailTemplates";

export async function POST(req: NextRequest) {
  try {
    const data: EventRegistrationData = await req.json();

    if (!data.name || !data.email || !data.eventId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const smtpUser = process.env.SMTP_USER || "hasstech04@gmail.com";
    const smtpPass = process.env.SMTP_PASS || "";

    // Check if the credentials are still placeholders
    if (!smtpPass || smtpPass === "your_gmail_app_password_here") {
      console.warn("SMTP credentials not configured. Please set SMTP_PASS in your .env.local file.");
      return NextResponse.json({
        error: "SMTP credentials not configured",
        errorType: "SMTP_NOT_CONFIGURED",
        message: "Please configure SMTP_USER and SMTP_PASS in your .env.local file with a valid Gmail App Password."
      }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const origin = req.nextUrl.origin;
    const htmlBody = generateEventEmail(data, origin);

    await transporter.sendMail({
      from: `"THE STUDENT SPACE Community" <${smtpUser}>`,
      to: smtpUser,
      subject: `🎟️ Event Seat Reserved — ${data.eventId} | ${data.name}`,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Events email error:", error);
    return NextResponse.json({
      error: "Failed to send email",
      message: error?.message || String(error)
    }, { status: 500 });
  }
}
