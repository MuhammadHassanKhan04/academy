"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, BookOpen, Clock, Calendar, CheckCircle2 } from "lucide-react";
import { AI_IT_COURSES } from "@/data/coursesData";

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "tech" | "coaching">("all");

  const filteredCourses = AI_IT_COURSES.filter((course) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
    if (activeTab === "tech") return matchesSearch;
    // For coaching preview, we can mock or filter. Since we have our custom database, let's focus on showing our AI/IT courses under "tech", and school grades info under "coaching".
    return matchesSearch;
  });

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">OUR CURRICULUM</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Explore Our <span className="text-gradient-blue dark:text-gradient-gold">Academic Packages</span> & AI Programs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Find the perfect course program designed to build conceptual strength and modern technical capabilities.
        </p>
      </section>

      {/* 2. FILTER & SEARCH PANEL */}
      <section className="p-4 rounded-2xl glass-panel border border-blue-500/10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search courses or tools (e.g. Python, CrewAI)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-primary-blue-light"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full md:w-auto overflow-x-auto">
          {[
            { id: "all", label: "All Curriculum" },
            { id: "tech", label: "AI & IT Courses" },
            { id: "coaching", label: "Coaching Classes" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. COURSES GRID */}
      <section>
        <AnimatePresence mode="wait">
          {activeTab === "coaching" ? (
            <motion.div
              key="coaching"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left"
            >
              {/* Coaching grid layout */}
              {[5, 6, 7, 8, 9, 10].map((gradeNum) => (
                <div key={gradeNum} className="rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel overflow-hidden p-6 flex flex-col justify-between h-80 hover:border-primary-blue/30 transition-all">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-primary-blue-light dark:text-gold bg-blue-500/10 px-2 py-0.5 rounded">Conceptual Syllabus</span>
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Class {gradeNum} Batch</span>
                    </div>
                    <h3 className="font-outfit font-extrabold text-xl text-slate-900 dark:text-white">Grade {gradeNum} Coaching</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Comprehensive weekday classes focusing on Mathematics, Science subjects, English, Urdu, and computer education basics. We track monthly boards metrics.
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {["Maths", "English", "Science", "Urdu", "Computer"].map((sub) => (
                        <span key={sub} className="text-[9px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Daily slots available</p>
                      <p className="text-xs font-black text-slate-900 dark:text-white">Matric / O-Levels</p>
                    </div>
                    <Link
                      href="/admissions"
                      className="px-4 py-2 rounded-xl bg-primary-blue text-white hover:bg-primary-blue-dark text-xs font-bold transition-all"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="tech"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left"
            >
              {filteredCourses.map((course) => {
                // Calculate 25% discount
                const oneShotPayment = (course.monthlyFee * parseInt(course.duration)) * 0.75;
                return (
                  <motion.div
                    key={course.slug}
                    layout
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden glass-panel flex flex-col justify-between h-[450px]"
                  >
                    {/* Header segment with background image */}
                    <div className="relative p-6 h-40 flex flex-col justify-end overflow-hidden border-b border-slate-200/50 dark:border-slate-800/80 group">
                      {/* Course image background */}
                      <div className="absolute inset-0 z-0">
                        <Image
                          src={course.courseImage || "/course-web-dev.png"}
                          alt={course.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                          priority
                        />
                        <div className="absolute inset-0 bg-slate-950/75 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      </div>
                      
                      <div className="relative z-10 w-full">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] font-black uppercase text-gold bg-gold/10 px-2 py-0.5 rounded-full border border-gold/30">{course.duration}</span>
                          <span className="text-[11px] font-black text-yellow-400">Rs. {course.monthlyFee}/month</span>
                        </div>
                        <h3 className="font-outfit font-extrabold text-lg text-white leading-tight mb-1">{course.title}</h3>
                        <p className="text-[11px] text-slate-300 line-clamp-1">{course.tagline}</p>
                      </div>
                    </div>

                    {/* Middle description */}
                    <div className="p-6 flex-1 flex flex-col gap-4 justify-between">
                      <div className="space-y-4">
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {course.description}
                        </p>
                        
                        {/* Skills preview */}
                        <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold">Key skills learned</p>
                          <div className="flex flex-wrap gap-1">
                            {course.skills.slice(0, 2).map((skill) => (
                              <span key={skill} className="text-[9px] font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {skill.length > 25 ? skill.slice(0, 25) + "..." : skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Tools preview */}
                        <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold">Tools covered</p>
                          <div className="flex flex-wrap gap-1">
                            {course.tools.slice(0, 3).map((tool) => (
                              <span key={tool} className="text-[9px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded bg-slate-50/50 dark:bg-slate-900/40">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer actions */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                        <div>
                          <p className="text-[9px] text-emerald-500 font-bold uppercase">25% Discount</p>
                          <p className="text-[10px] text-slate-400">Upfront Pay: <span className="font-bold text-slate-900 dark:text-white">Rs. {oneShotPayment.toLocaleString()}</span></p>
                        </div>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all flex items-center gap-1"
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {activeTab !== "coaching" && filteredCourses.length === 0 && (
          <div className="text-center py-16 space-y-2">
            <p className="text-slate-400 text-sm">No courses matching your search query.</p>
            <button onClick={() => setSearchQuery("")} className="text-xs text-primary-blue-light hover:underline font-bold cursor-pointer">Clear Search</button>
          </div>
        )}
      </section>

      {/* 4. DYNAMIC FEE STRUCTURE CTA */}
      <section className="p-8 sm:p-12 rounded-3xl glass-panel border border-blue-500/10 text-center space-y-6">
        <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white">Flexible Installments & Upfront Discounts</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          We believe high-quality AI education should be accessible. Calculate your monthly installments or explore complete package structures.
        </p>
        <div>
          <Link
            href="/fees"
            className="px-6 py-3 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all shadow-md inline-block"
          >
            Calculate Fee & Discounts
          </Link>
        </div>
      </section>

    </div>
  );
}
