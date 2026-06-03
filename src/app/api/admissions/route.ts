import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateGeneralAdmissionEmail, GeneralAdmissionData } from "@/lib/emailTemplates";

export async function POST(req: NextRequest) {
  try {
    const data: GeneralAdmissionData = await req.json();

    if (!data.studentName || !data.phone || !data.email) {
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
    const htmlBody = generateGeneralAdmissionEmail(data, origin);

    await transporter.sendMail({
      from: `"THE STUDENT SPACE Admissions" <${smtpUser}>`,
      to: smtpUser,
      subject: `📋 New Admission Application — ${data.programType.toUpperCase()} | ${data.studentName}`,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("General admission email error:", error);
    return NextResponse.json({
      error: "Failed to send email",
      message: error?.message || String(error)
    }, { status: 500 });
  }
}
