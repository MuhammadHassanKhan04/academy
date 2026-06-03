import React from "react";
import { Scale, BookOpen, AlertOctagon, HelpCircle } from "lucide-react";

export default function TermsConditionsPage() {
  return (
    <div className="w-full flex flex-col gap-12 relative z-10 px-4 md:px-8 max-w-4xl mx-auto text-left">
      
      {/* HEADER */}
      <section className="text-center pt-8 space-y-4">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">RULES & CODES</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Terms & Conditions
        </h1>
        <p className="text-xs text-slate-400">Effective Date: May 25, 2026</p>
      </section>

      {/* CORE CLAUSES */}
      <section className="p-8 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed shadow-sm">
        
        {/* Admission */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary-blue-light" /> 1. Admission Policy
          </h3>
          <p>
            Admissions to both school coaching classes (Grade 5 to 10) and advanced AI/IT programs are subject to interview vetting and lab availability:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Students must submit true copies of prior grade sheets.</li>
            <li>We reserve the right to reject admissions if seats are fully filled or if candidate profiles do not match pre-requisites.</li>
          </ul>
        </div>

        {/* Fees */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary-blue-light" /> 2. Tuition Fee & Deadlines
          </h3>
          <p>
            Fee policies are critical for maintaining laboratory systems:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Monthly fees must be cleared by the **10th of every calendar month**.</li>
            <li>Late submissions are subject to a standard fine of Rs. 200 after the deadline.</li>
            <li>The **25% discount** is strictly restricted to upfront, complete course duration payments at the time of initial registration.</li>
          </ul>
        </div>

        {/* Conduct */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-primary-blue-light" /> 3. Student Conduct & Lab Rules
          </h3>
          <p>
            THE STUDENT SPACE is a futuristic, highly advanced environment. Students must maintain strict discipline:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>No food or liquids are allowed near computing workstations or servers.</li>
            <li>Ethical usage of AI API keys is mandatory. Downloading unverified software or mining is strictly prohibited.</li>
            <li>Aggressive behavior towards staff, mentors, or other students will result in immediate suspension without refund.</li>
          </ul>
        </div>

        {/* Refunds */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary-blue-light" /> 4. Refund & Cancellation Rules
          </h3>
          <p>
            Tuition refunds are structured as follows:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>**100% Refund**: Request submitted within 3 days of registration, prior to batch commencement.</li>
            <li>**No Refund**: Applicable once the student has attended more than 2 lectures in their assigned cohort slot.</li>
            <li>Upfront payment discounts are non-refundable in cases of mid-course student withdrawal.</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-xs">
          <p>
            By completing online registration or signing the paper admission docket, parents and students agree to comply with the rules outlined in these Terms.
          </p>
          <p className="font-bold text-primary-blue-light dark:text-gold mt-2">
            Contact HR Desk: career@thestudentspace.pk | Phone: 0322 1761566
          </p>
        </div>

      </section>

    </div>
  );
}
