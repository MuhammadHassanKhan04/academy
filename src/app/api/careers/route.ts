import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateCareerEmail, CareerApplicationData } from "@/lib/emailTemplates";

export async function POST(req: NextRequest) {
  try {
    const data: CareerApplicationData = await req.json();

    if (!data.name || !data.phone || !data.position) {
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
    const htmlBody = generateCareerEmail(data, origin);

    await transporter.sendMail({
      from: `"THE STUDENT SPACE Careers" <${smtpUser}>`,
      to: smtpUser,
      subject: `💼 New Job Application — ${data.position} | ${data.name}`,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Careers email error:", error);
    return NextResponse.json({
      error: "Failed to send email",
      message: error?.message || String(error)
    }, { status: 500 });
  }
}
