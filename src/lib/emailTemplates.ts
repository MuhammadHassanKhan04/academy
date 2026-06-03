// src/lib/emailTemplates.ts
// =====================================
// HTML email templates for the three admission types.
// Each function returns a full HTML string ready for Nodemailer.
// -----------------------------------------------------


export interface CourseAdmissionData {
  studentName: string;
  phone: string;
  email?: string;
  courseName: string;
  fee: number;
  admissionId: string;
  photoUrl?: string;
}

export interface GeneralAdmissionData {
  studentName: string;
  phone: string;
  email?: string;
  programType: string;
  admissionId: string;
}

/** Helper to format currency */
const fmtCurrency = (n: number) => `$${n.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

/** Base email layout, using OKLCH colors via inline CSS */
export function baseLayout(title: string, body: string, origin: string) {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e5e7eb; padding: 20px;">
      <img src="${origin}/logo.png" alt="Logo" style="width: 150px; margin-bottom: 20px;" />
      <h1 style="color: oklch(0.4 0.1 240);">${title}</h1>
      ${body}
      <style>
        .button { background: oklch(0.6 0.2 240); color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px; }
      </style>
    </div>
  `;
}

/** Course admission email */
export function generateCourseAdmissionEmail(data: CourseAdmissionData, origin: string) {
  const body = `
    <p>Hello ${data.studentName},</p>
    <p>Thank you for applying to <strong>${data.courseName}</strong>. Below are your details:</p>
    <ul>
      <li><strong>Admission ID:</strong> ${data.admissionId}</li>
      <li><strong>Course fee:</strong> ${fmtCurrency(data.fee)}</li>
      <li><strong>Contact:</strong> ${data.phone}</li>
    </ul>
    <p>You can view your admission status anytime at <a href="${origin}/admissions">My Admissions</a>.</p>
    <a href="${origin}/id-card/${data.admissionId}" class="button">Download ID Card</a>
  `;
  return baseLayout('New Course Admission', body, origin);
}

/** General admission (program) email */
export function generateGeneralAdmissionEmail(data: GeneralAdmissionData, origin: string) {
  const body = `
    <p>Hello ${data.studentName},</p>
    <p>We have received your request for the <strong>${data.programType}</strong> program.</p>
    <ul>
      <li><strong>Admission ID:</strong> ${data.admissionId}</li>
      <li><strong>Contact:</strong> ${data.phone}</li>
    </ul>
    <p>Check your application status <a href="${origin}/admissions">here</a>.</p>
  `;
  return baseLayout('New Admission Request', body, origin);
}

/** Utility to embed a base64 image (e.g., logo) */
export function embedBase64Image(src: string) {
  // In a real project you would read the file and convert to base64.
  // Here we simply return the src assuming it is already a data URL.
  return src;
}

/** Exported for PDF generation */
export { fmtCurrency };
export interface CareerApplicationData {
  name: string;
  phone: string;
  email?: string;
  position: string;
  coverLetter?: string;
}

export function generateCareerEmail(data: CareerApplicationData, origin: string) {
  const body = `
    <p>Hello HR,</p>
    <p>A new career application has been received:</p>
    <ul>
      <li><strong>Name:</strong> ${data.name}</li>
      <li><strong>Phone:</strong> ${data.phone}</li>
      <li><strong>Email:</strong> ${data.email ?? 'N/A'}</li>
      <li><strong>Position:</strong> ${data.position}</li>
      <li><strong>Cover Letter:</strong> ${data.coverLetter ?? 'N/A'}</li>
    </ul>
    <p>View details in the admin portal.</p>
    <a href="${origin}/admin/careers" class="button">Open Admin</a>
  `;
  return baseLayout('New Career Application', body, origin);
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function generateContactEmail(data: ContactFormData, origin: string) {
  const body = `
    <p>New contact message from ${data.name} (${data.email})</p>
    <p><strong>Subject:</strong> ${data.subject}</p>
    <p>${data.message}</p>
  `;
  return baseLayout('Contact Form Submission', body, origin);
}

export interface EventRegistrationData {
  name: string;
  email: string;
  eventId: string;
}

export function generateEventEmail(data: EventRegistrationData, origin: string) {
  const body = `
    <p>${data.name} has registered for event ${data.eventId}.</p>
    <p>Contact: ${data.email}</p>
  `;
  return baseLayout('Event Registration', body, origin);
}

export interface NewsletterSubscriptionData {
  email: string;
}

export function generateNewsletterEmail(data: NewsletterSubscriptionData, origin: string) {
  const body = `
    <p>New newsletter subscription: ${data.email}</p>
  `;
  return baseLayout('Newsletter Subscription', body, origin);
}


