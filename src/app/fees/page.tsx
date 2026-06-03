"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CreditCard, Calculator, HelpCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { AI_IT_COURSES } from "@/data/coursesData";

const COACHING_FEES = [
  { grade: "Grade 5 & 6 Batches", monthly: "Rs. 2,500", duration: "Yearly Session", subjects: "Maths, Science, English, Computer, Urdu" },
  { grade: "Grade 7 & 8 Batches", monthly: "Rs. 3,000", duration: "Yearly Session", subjects: "Maths, Science, English, Computer, Urdu" },
  { grade: "Grade 9 Matric / O-Levels", monthly: "Rs. 4,000", duration: "Yearly Session", subjects: "Maths, Physics, Chemistry, Computer, English" },
  { grade: "Grade 10 Matric / O-Levels", monthly: "Rs. 4,500", duration: "Yearly Session", subjects: "Maths, Physics, Chemistry, Computer, English" },
];

export default function FeeStructurePage() {
  const [selectedCourseSlug, setSelectedCourseSlug] = useState(AI_IT_COURSES[0].slug);
  const [calcPlan, setCalcPlan] = useState<"monthly" | "oneshot">("oneshot");

  const activeCourse = AI_IT_COURSES.find(c => c.slug === selectedCourseSlug) || AI_IT_COURSES[0];

  const durationMonths = parseInt(activeCourse.duration);
  const totalMonthsVal = isNaN(durationMonths) ? 1 : durationMonths;
  const totalMonthlyCost = activeCourse.monthlyFee * totalMonthsVal;
  const oneshotCost = totalMonthlyCost * 0.75;
  const oneshotSavings = totalMonthlyCost * 0.25;

  return (
    <div className="w-full flex flex-col gap-20 relative z-10 px-4 md:px-8 max-w-7xl mx-auto text-left">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">FINANCIAL TRANSPARENCY</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Tuition & <span className="text-gradient-blue dark:text-gradient-gold">Fee Structure</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Clear billing matrices with flexible installments and an upfront 25% discount for complete payments.
        </p>
      </section>

      {/* 2. DYNAMIC CALCULATOR & COURSE FEES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Detailed Matrix Tables */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* AI & IT courses table */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard className="w-5.5 h-5.5 text-primary-blue-light dark:text-gold" /> AI & IT Certificates Tuition Matrix
            </h3>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white/20 dark:bg-dark-card/30">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/60 font-bold text-slate-700 dark:text-slate-200">
                    <th className="p-4">Program Title</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4">Monthly Fee</th>
                    <th className="p-4 text-emerald-500">One-Shot Pay (25% OFF)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-600 dark:text-slate-300">
                  {AI_IT_COURSES.map((course) => {
                    const months = parseInt(course.duration) || 1;
                    const totalCost = course.monthlyFee * months;
                    const discounted = totalCost * 0.75;
                    return (
                      <tr key={course.slug} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-slate-800 dark:text-white">{course.title}</td>
                        <td className="p-4">{course.duration}</td>
                        <td className="p-4">Rs. {course.monthlyFee.toLocaleString()}/mo</td>
                        <td className="p-4 font-semibold text-emerald-500">Rs. {discounted.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* School Coaching table */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">
              Secondary Coaching Classes Fee
            </h3>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white/20 dark:bg-dark-card/30">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/60 font-bold text-slate-700 dark:text-slate-200">
                    <th className="p-4">Academic Grade</th>
                    <th className="p-4">Monthly Fee</th>
                    <th className="p-4">Subjects Covered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-600 dark:text-slate-300">
                  {COACHING_FEES.map((fee, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                      <td className="p-4 font-bold text-slate-800 dark:text-white">{fee.grade}</td>
                      <td className="p-4">{fee.monthly}/mo</td>
                      <td className="p-4 text-slate-400">{fee.subjects}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right: Dynamic Interactive Calculator */}
        <div className="lg:col-span-5 sticky top-28">
          <div className="p-6 rounded-3xl glass-panel border border-blue-500/20 shadow-xl space-y-6">
            
            <div className="space-y-1">
              <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-gold" /> Fee Estimator
              </h3>
              <p className="text-[10px] text-slate-400">Calculate package prices and savings automatically.</p>
            </div>

            {/* Course Selector */}
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-400">Select Technical Course</label>
              <select
                value={selectedCourseSlug}
                onChange={(e) => setSelectedCourseSlug(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400 font-bold"
              >
                {AI_IT_COURSES.map(c => (
                  <option key={c.slug} value={c.slug}>{c.title}</option>
                ))}
              </select>
            </div>

            {/* Plan switcher */}
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-400">Choose Installment Schedule</label>
              <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <button 
                  onClick={() => setCalcPlan("monthly")}
                  className={`py-2.5 rounded-lg font-bold transition-all cursor-pointer ${calcPlan === "monthly" ? "bg-white dark:bg-dark-card shadow text-primary-blue dark:text-gold" : "text-slate-500"}`}
                >
                  Monthly Installment
                </button>
                <button 
                  onClick={() => setCalcPlan("oneshot")}
                  className={`py-2.5 rounded-lg font-bold transition-all cursor-pointer ${calcPlan === "oneshot" ? "bg-white dark:bg-dark-card shadow text-primary-blue dark:text-gold" : "text-slate-500"}`}
                >
                  One-Shot Complete
                </button>
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-white/5 space-y-4 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Selected Course Duration</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{activeCourse.duration}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Standard Monthly Fee</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">Rs. {activeCourse.monthlyFee.toLocaleString()}/mo</span>
              </div>

              {calcPlan === "oneshot" ? (
                <>
                  <div className="flex justify-between text-slate-500">
                    <span>Original Price ({activeCourse.duration})</span>
                    <span className="line-through">Rs. {totalMonthlyCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>One-Shot 25% Discount</span>
                    <span className="font-semibold text-emerald-500">- Rs. {oneshotSavings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-slate-200/60 dark:border-slate-800/80 pt-3">
                    <span className="text-slate-800 dark:text-white">Discounted Pay Price</span>
                    <span className="text-emerald-500">Rs. {oneshotCost.toLocaleString()}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-sm font-bold border-t border-slate-200/60 dark:border-slate-800/80 pt-3">
                  <span className="text-slate-800 dark:text-white">Total Course Tuition</span>
                  <span className="text-primary-blue-light dark:text-gold">Rs. {totalMonthlyCost.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="pt-2">
              <Link
                href="/admissions"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-light hover:from-primary-blue-dark text-white text-center text-xs font-bold shadow transition-all block"
              >
                Apply Online Enrollment
              </Link>
            </div>

          </div>
        </div>

      </section>

      {/* 3. FINANCIAL POLICIES */}
      <section className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-500 space-y-4">
        <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white">General Tuition Policies</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
          <div className="space-y-2">
            <p className="font-bold text-slate-800 dark:text-slate-300">1. Payment Deadlines</p>
            <p>Monthly fee slips are dispatched on the 1st of every month and must be cleared by the 10th. Fine rates apply after deadlines.</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-slate-800 dark:text-slate-300">2. Refund Guidelines</p>
            <p>Refund requests must be formally submitted in writing within 3 days of registration. Mid-session withdrawals are non-refundable.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
