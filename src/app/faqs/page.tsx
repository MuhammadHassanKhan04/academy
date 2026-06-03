"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown, BookOpen, Cpu, CreditCard, Calendar } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
  category: "general" | "coaching" | "tech" | "fees";
}

const FAQS_LIST: FaqItem[] = [
  {
    category: "general",
    q: "Where is THE STUDENT SPACE located?",
    a: "We are located at W-003 Ground Floor, Haroon Royal City Phase 3, Block 17, Gulistan-e-Johar, Karachi, Pakistan. Our campus is fully air-conditioned and features a modern computing laboratory."
  },
  {
    category: "general",
    q: "What are the timings of the institute?",
    a: "Coaching Classes run from Monday to Friday, 3:00 PM to 8:00 PM. Our Advanced AI & IT courses run in weekend slots (Saturday and Sunday) from 9:00 AM to 5:00 PM."
  },
  {
    category: "coaching",
    q: "Which boards do you cover for coaching classes?",
    a: "We provide comprehensive coaching for both Matriculation (Karachi Board) and Cambridge (O-Levels) syllabus targets, from Grade 5 to 10."
  },
  {
    category: "coaching",
    q: "What subjects are taught in Grade 5 to 10 coaching?",
    a: "We cover all compulsory subjects: Mathematics, English, General Science (Physics, Chemistry, Biology split for higher grades), Urdu, and Computer Science."
  },
  {
    category: "tech",
    q: "Do I need programming experience to join Agentic AI?",
    a: "No prior experience is strictly required, though basic computer literacy and general logical skills are helpful. Our courses start with core concepts and step-by-step programming labs."
  },
  {
    category: "tech",
    q: "Will I receive physical certificates?",
    a: "Yes, you will receive a professional, graded physical certificate from THE STUDENT SPACE upon successfully building and defending your final project."
  },
  {
    category: "fees",
    q: "How does the 25% discount work?",
    a: "If you pay the entire course tuition upfront instead of monthly installments, we offer a flat 25% discount. For instance, the 4-Month Agentic AI course goes from Rs. 24,000 down to Rs. 18,000 total!"
  },
  {
    category: "fees",
    q: "What payment methods do you support?",
    a: "We support cash payments at the campus desk, bank wire transfers, and mobile transfers (JazzCash/EasyPaisa). Invoices are sent directly to your email."
  }
];

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "general" | "coaching" | "tech" | "fees">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = activeCategory === "all"
    ? FAQS_LIST
    : FAQS_LIST.filter(item => item.category === activeCategory);

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-4xl mx-auto text-left">
      
      {/* HEADER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">SUPPORT DESK</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Frequently Asked <span className="text-gradient-blue dark:text-gradient-gold">FAQs</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Have queries about batches, certifications, or timings? Browse our structured answers.
        </p>
      </section>

      {/* FILTER BUTTONS */}
      <section className="flex flex-wrap justify-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full overflow-x-auto">
        {[
          { id: "all", label: "All Questions", icon: HelpCircle },
          { id: "general", label: "General & Hours", icon: Calendar },
          { id: "coaching", label: "Coaching Classes", icon: BookOpen },
          { id: "tech", label: "AI & Tech Courses", icon: Cpu },
          { id: "fees", label: "Fees & Payment", icon: CreditCard }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveCategory(tab.id as any);
              setOpenIndex(null);
            }}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeCategory === tab.id
                ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </section>

      {/* FAQS ACCORDION */}
      <section className="space-y-4">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-dark-card/30 p-5 transition-all shadow-sm hover:border-primary-blue/30"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-500/10 flex items-center justify-center text-primary-blue-light font-outfit text-xs">Q</span>
                  {faq.q}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              
              {isOpen && (
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-4 flex gap-2">
                  <span className="w-6 h-6 rounded-lg bg-yellow-500/10 flex items-center justify-center text-gold font-outfit text-xs flex-shrink-0">A</span>
                  <p className="pt-0.5">{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="p-8 sm:p-12 rounded-3xl glass-panel border border-blue-500/10 text-center space-y-4">
        <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">Still have questions?</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          Our online WhatsApp representatives are available for direct messaging and custom registration solutions.
        </p>
        <div>
          <a
            href="https://wa.me/923221761566"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md inline-block"
          >
            Chat Live on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
