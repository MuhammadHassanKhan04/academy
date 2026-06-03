// src/app/api/id-card-email/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateAdminIdCardPdf, AdminIdCardData } from "@/lib/pdfGenerators";

export async function POST(req: NextRequest) {
  try {
    const { studentId, studentName, email, photoUrl } = await req.json();
    if (!studentId || !studentName || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Prepare PDF data
    const pdfData: AdminIdCardData = {
      adminName: studentName,
      adminEmail: email,
      adminId: studentId,
      instituteName: "The Student Space",
      logoUrl: undefined, // could be a static URL if you have a logo
    };
    const pdfBytes = await generateAdminIdCardPdf(pdfData);

    // Setup SMTP (reuse same env vars as admissions)
    const smtpUser = process.env.SMTP_USER || "hasstech04@gmail.com";
    const smtpPass = process.env.SMTP_PASS || "";
    if (!smtpPass) {
      return NextResponse.json({ error: "SMTP not configured" }, { status: 503 });
    }
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });

    // Send email with PDF attachment
    await transporter.sendMail({
      from: `"THE STUDENT SPACE" <${smtpUser}>`,
      to: email,
      subject: "Your Admin ID Card",
      html: `<p>Dear ${studentName},</p><p>Please find attached your admin ID card.</p>`,
      attachments: [
        {
          filename: `${studentId}_ID_Card.pdf`,
          content: Buffer.from(pdfBytes),
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("ID card email error:", error);
    return NextResponse.json({ error: "Failed to send ID card", message: error?.message || String(error) }, { status: 500 });
  }
}
