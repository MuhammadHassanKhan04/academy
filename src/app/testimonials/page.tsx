"use client";

import React, { useState } from "react";
import { Star, Quote, GraduationCap, Sparkles, Filter } from "lucide-react";

interface Review {
  id: number;
  name: string;
  role: string;
  type: "student" | "parent";
  category: "coaching" | "tech";
  review: string;
  stars: number;
}

const REVIEWS_LIST: Review[] = [
  {
    id: 1,
    name: "Syed Bilal",
    role: "Agentic AI Graduate",
    type: "student",
    category: "tech",
    review: "The Agentic AI course completely changed my perspective on automation. I built 3 working multi-agent systems during my final class defense. The labs here are fully equipped with dedicated high-speed workstation slots.",
    stars: 5
  },
  {
    id: 2,
    name: "Ayesha Fatima",
    role: "Class 9th Student",
    type: "student",
    category: "coaching",
    review: "THE STUDENT SPACE has a very friendly environment. The teachers make complex Mathematics and Chemistry formulas so easy to grasp. My grades went from B to A+ in board preparation!",
    stars: 5
  },
  {
    id: 3,
    name: "Mrs. Farooq",
    role: "Parent of Grade 8 Student",
    type: "parent",
    category: "coaching",
    review: "I am amazed by how they combine traditional secondary school coaching with computational coding skills. My son is preparing for exams and writing Python scripts at the same time! Teachers provide regular progress logs.",
    stars: 5
  },
  {
    id: 4,
    name: "Mohammad Harris",
    role: "Web Development Graduate",
    type: "student",
    category: "tech",
    review: "The React & Next.js curriculum matches international web standards. I built a complete e-commerce product in my final month. Now I am working as a freelance web engineer on international contracts.",
    stars: 5
  },
  {
    id: 5,
    name: "Zainab Raza",
    role: "Parent of Grade 10 Student",
    type: "parent",
    category: "coaching",
    review: "My daughter attended Grade 10 biology and chemistry coaching classes here. The concept clarity slides and weekend exam simulations really helped her score 92% in matriculation board finals. Highly satisfied!",
    stars: 5
  },
  {
    id: 6,
    name: "Ahsan Siddiqui",
    role: "Generative AI Graduate",
    type: "student",
    category: "tech",
    review: "Prompt engineering and RAG databases were covered comprehensively. The instructor Hania is an industry veteran and guided us through setting up Pinecone vectors. Best tech training center in Gulistan-e-Johar.",
    stars: 5
  }
];

export default function TestimonialsPage() {
  const [filterType, setFilterType] = useState<"all" | "tech" | "coaching">("all");

  const filteredReviews = filterType === "all"
    ? REVIEWS_LIST
    : REVIEWS_LIST.filter(r => r.category === filterType);

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-6xl mx-auto text-left">
      
      {/* HEADER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">SUCCESS STORIES</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight flex items-center justify-center gap-1.5">
          Student & Parent <span className="text-gradient-blue dark:text-gradient-gold">Reviews</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Discover why families and graduates in Karachi trust THE STUDENT SPACE for secondary education and AI skillsets.
        </p>
      </section>

      {/* FILTER CONTROLS */}
      <section className="flex justify-center gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-md mx-auto w-full">
        {[
          { id: "all", label: "All Reviews" },
          { id: "tech", label: "AI & Tech Graduates" },
          { id: "coaching", label: "Coaching Batches" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex-1 cursor-pointer whitespace-nowrap ${
              filterType === tab.id
                ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* REVIEWS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredReviews.map((review) => (
          <div 
            key={review.id}
            className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 relative flex flex-col justify-between hover:border-primary-blue/30 transition-all shadow-sm"
          >
            {/* Quote decoration */}
            <Quote className="absolute right-6 top-6 w-10 h-10 text-slate-200 dark:text-slate-800/40 pointer-events-none" />

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-1">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <span className="text-[9px] font-black uppercase text-primary-blue-light dark:text-gold bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/10">
                  {review.type}
                </span>
              </div>

              <p className="text-sm italic leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
                “{review.review}”
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3 mt-6">
              <div className="w-10 h-10 rounded-full bg-primary-blue/10 dark:bg-blue-900/30 flex items-center justify-center text-primary-blue-light dark:text-gold font-bold">
                {review.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white leading-tight">{review.name}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">{review.role}</p>
              </div>
            </div>

          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="p-8 sm:p-12 rounded-3xl glass-panel border border-blue-500/10 text-center space-y-4">
        <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">Join the Success Ranks!</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          Ensure conceptual mastery and modern job-ready skills under senior Karachi mentorship.
        </p>
        <div>
          <a
            href="/admissions"
            className="px-6 py-3 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all shadow-md inline-block"
          >
            Apply Online Admission
          </a>
        </div>
      </section>

    </div>
  );
}
