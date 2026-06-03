// src/lib/pdfGenerators.ts
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export interface AdminIdCardData {
  adminName: string;
  adminEmail: string;
  adminId: string;
  instituteName: string;
  logoUrl?: string;
}

/**
 * Generates a simple branded ID‑card PDF for an admin.
 * Returns a Uint8Array buffer that can be attached to an email.
 */
export async function generateAdminIdCardPdf(data: AdminIdCardData) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([350, 200]);
  const { width, height } = page.getSize();

  // Background gradient (simple solid color for example)
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: rgb(0.02, 0.1, 0.2), // dark navy tone
  });

  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const smallFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Institute name
  page.drawText(data.instituteName, {
    x: 20,
    y: height - 30,
    size: 16,
    font,
    color: rgb(0.9, 0.9, 0.9),
  });

  // Admin name and ID
  page.drawText(`Name: ${data.adminName}`, {
    x: 20,
    y: height - 60,
    size: 12,
    font,
    color: rgb(1, 1, 1),
  });
  page.drawText(`ID: ${data.adminId}`, {
    x: 20,
    y: height - 80,
    size: 12,
    font,
    color: rgb(1, 1, 1),
  });

  // Email
  page.drawText(`Email: ${data.adminEmail}`, {
    x: 20,
    y: height - 100,
    size: 12,
    font: smallFont,
    color: rgb(0.8, 0.8, 0.8),
  });

  // Optional logo (if provided)
  if (data.logoUrl) {
    try {
      const logoBytes = await fetch(data.logoUrl).then((res) => res.arrayBuffer());
      const logoImage = await pdfDoc.embedPng(logoBytes);
      const logoDims = logoImage.scale(0.2);
      page.drawImage(logoImage, {
        x: width - logoDims.width - 20,
        y: height - logoDims.height - 20,
        width: logoDims.width,
        height: logoDims.height,
      });
    } catch (e) {
      // ignore logo if fetch fails
    }
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes; // Uint8Array
}
