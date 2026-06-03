import React from "react";
import Image from "next/image";

export default function SummerCampPage() {
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "";
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-elegant">
      <h1 className="text-3xl font-display mb-6 text-center">Summer Camp – AI & IT Basics</h1>
      <section className="border-l-4 border-primary pl-4 mb-6">
        <h2 className="text-xl font-semibold mb-3">Program Overview</h2>
        <p className="mb-4">
          Join our <strong>Summer Camp</strong> for students under 15 years old. Over <strong>2 months</strong> we teach AI fundamentals, IT basics, computer operations, and English language using MS Office tools. The course is designed for small groups (max 15 students) to ensure hands‑on learning.
        </p>
        <ul className="list-disc pl-6 mb-4">
          <li>AI &amp; IT concepts (Python basics, simple algorithms)</li>
          <li>Computer fundamentals (hardware, OS navigation)</li>
          <li>MS Office suite proficiency (Word, Excel, PowerPoint)</li>
          <li>English language practice for technical communication</li>
        </ul>
        <p className="font-bold">Fee: <span className="text-primary">5,000 PKR per month</span> (no discount for one‑shot payment)</p>
        <p className="mt-2 text-sm text-gray-600">*No discontinuation planned – the camp will run continuously each summer.</p>
        <div className="mt-6 flex justify-center">
          <a href="mailto:info@thestudentspace.com?subject=Summer%20Camp%20Enrollment" className="px-6 py-2 bg-primary text-white rounded shadow-elegant hover:bg-primary/90 transition">
            Enroll Now
          </a>
        </div>
      </section>
    </div>
  );
}
