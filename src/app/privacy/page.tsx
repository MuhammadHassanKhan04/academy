import React from "react";
import { ShieldAlert, Database, Lock, EyeOff } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full flex flex-col gap-12 relative z-10 px-4 md:px-8 max-w-4xl mx-auto text-left">
      
      {/* HEADER */}
      <section className="text-center pt-8 space-y-4">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">LEGAL DIRECTIVES</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400">Effective Date: May 25, 2026</p>
      </section>

      {/* CORE CLAUSES */}
      <section className="p-8 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed shadow-sm">
        
        {/* Intro */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary-blue-light" /> 1. Commitment to Data Safety
          </h3>
          <p>
            At **THE STUDENT SPACE**, we hold the privacy and security of our students and parents in the highest regard. This document outlines how we collect, store, utilize, and protect student transcripts, personal profiles, contact records, and laboratory projects.
          </p>
        </div>

        {/* Collection */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-primary-blue-light" /> 2. Information Collected
          </h3>
          <p>
            During admission or online applications, we collect the following metrics:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Student full name, age, and academic grade (5th to 10th).</li>
            <li>Parent or guardian contact numbers (WhatsApp enabled) and physical addresses.</li>
            <li>Email addresses for grade sheets, invoices, and scheduling notices.</li>
            <li>Student programming repositories (Git keys or dashboard uploads) for certificate grading.</li>
          </ul>
        </div>

        {/* Protection */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-primary-blue-light" /> 3. Data Confidentiality & Sharing
          </h3>
          <p>
            THE STUDENT SPACE does not sell, lease, or distribute student directories to any external commercial companies or marketing networks. All records are stored securely on local administrative systems and cloud servers. Information is shared strictly under the following scopes:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Instructors for assignment tracking and exam evaluation.</li>
            <li>Billing desk for installment payment audits.</li>
            <li>Under strict legal compliance if requested by regulatory bodies in Pakistan.</li>
          </ul>
        </div>

        {/* Cookies */}
        <div className="space-y-3">
          <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-primary-blue-light" /> 4. Cookies & Dashboard Caching
          </h3>
          <p>
            Our web platform utilizes standard browser cookies to retain user preferences (e.g. Dark/Light mode state), cache chat widgets records, and maintain session keys for student dashboard testing. You can choose to disable cookies via your browser settings, though some interactive elements might experience layout shift.
          </p>
        </div>

        {/* Contact */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
          <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white">Questions & Corrections</h4>
          <p>
            If you wish to update, correct, or delete student profiles from our records, please write directly to our support desk:
          </p>
          <p className="font-semibold text-primary-blue-light dark:text-gold">
            Email: privacy@thestudentspace.pk | Call/WhatsApp: 0322 1761566
          </p>
        </div>

      </section>

    </div>
  );
}
