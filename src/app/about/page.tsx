"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Users, BookOpen, Clock, HeartHandshake, Eye, Target, Compass } from "lucide-react";
import { AI_IT_COURSES } from "@/data/coursesData";

const STATS = [
  { label: "Active Student Batches", value: "20+", icon: Users },
  { label: "AI & Coding Projects Built", value: "150+", icon: Award },
  { label: "Instructors & Tech Mentors", value: "10+", icon: BookOpen },
  { label: "Happy Graduated Alumni", value: "500+", icon: Clock },
];

const TIMELINE = [
  {
    year: "2022",
    title: "The Vision",
    desc: "Founded in Karachi with 2 coaching batches, focusing on eliminating traditional learning rote-methods from school classes."
  },
  {
    year: "2023",
    title: "AI Lab Integration",
    desc: "Established a 15-station high-speed computer lab. Launched first Python coding module for secondary students."
  },
  {
    year: "2024",
    title: "Generative AI Launch",
    desc: "Partnered with local software houses to deploy LLM application structures and Generative AI modules into weekend slots."
  },
  {
    year: "2025",
    title: "Agentic AI Milestone",
    desc: "Pioneered Agentic AI training in Gulistan-e-Johar, helping students build autonomous systems and e-commerce scripts."
  }
];

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col gap-24 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. HERO BANNER */}
      <section className="text-center pt-8 space-y-6 max-w-3xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">OUR MISSION & PROFILE</span>
        <h1 className="font-outfit font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Pioneering Futuristic Education In <span className="text-gradient-blue dark:text-gradient-gold">Karachi</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Learn, Grow, and Succeed with custom coaching classes and digital certificate programs engineered to empower students.
        </p>
      </section>

      {/* 2. STATS SECTION */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className="p-6 rounded-2xl glass-panel border border-blue-500/10 text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-primary-blue/5 dark:bg-blue-900/20 border border-blue-500/10 flex items-center justify-center text-primary-blue-light dark:text-gold mx-auto mb-2">
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="block font-outfit font-black text-3xl text-slate-900 dark:text-white">{stat.value}</span>
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* 3. FOUNDER VISION & STORY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Story details */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Academy Story</span>
          <h2 className="font-outfit font-bold text-3xl text-slate-900 dark:text-white">Conceptual Coaching Combined with Coding Lab</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            THE STUDENT SPACE was founded in Karachi to address the critical gaps in standard primary-to-secondary school systems. Recognizing that traditional educational templates prioritize rote memorization over logical concept comprehension, our founders established an environment where students first master their syllabus concepts (Maths, English, Science) and immediately apply logical structuring on digital screens.
          </p>
          
          <div className="p-6 rounded-2xl bg-gradient-to-r from-primary-blue/5 to-slate-950/20 border border-blue-500/10 space-y-4">
            <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-4.5 h-4.5 text-gold" /> Founder's Vision Statement
            </h4>
            <p className="text-xs italic text-slate-600 dark:text-slate-400 leading-relaxed">
              \"Every student in Pakistan has immense potential. Our goal is to unlock this capacity by providing world-class tech stack skills alongside matric/Cambridge grades. A student in Class 8 can understand algebraic geometry and write search agents. We make that happen.\"
            </p>
            <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500">— Founder, THE STUDENT SPACE</span>
          </div>
        </div>

        {/* Vision details cards */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "Provide affordable, elite-standard school coaching and dynamic AI training that develops independent problem solvers."
            },
            {
              icon: Compass,
              title: "Our core goals",
              desc: "Integrate computational logic with core curriculum subjects. Ensure 100% conceptual score performance in board assessments."
            },
            {
              icon: HeartHandshake,
              title: "Why Trust Us?",
              desc: "Professional trainers, fully equipped systems laboratory, safe physical campus environment, and regular parent progress reports."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800 flex gap-4 items-start text-left">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-primary-blue-light dark:text-gold flex-shrink-0">
                <item.icon className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TIMELINE OF MILESTONES */}
      <section className="text-center space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Evolution Timeline</span>
          <h2 className="font-outfit font-bold text-3xl text-slate-900 dark:text-white">Our Educational Milestones</h2>
          <p className="text-sm text-slate-500">A journey of dedication and high-tech advancement in Karachi.</p>
        </div>

        <div className="relative border-l border-slate-200 dark:border-slate-800 max-w-2xl mx-auto text-left pl-8 space-y-10">
          {TIMELINE.map((item, idx) => (
            <div key={idx} className="relative">
              {/* Timeline bubble icon */}
              <span className="absolute -left-12.5 top-1 w-9 h-9 rounded-full bg-primary-blue dark:bg-dark-card border-2 border-primary-blue-light dark:border-gold flex items-center justify-center text-white dark:text-gold font-outfit font-bold text-xs shadow-md">
                {item.year.slice(2)}
              </span>
              <div className="space-y-1">
                <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white flex items-center gap-3">
                  {item.title}
                  <span className="text-[10px] text-primary-blue-light dark:text-gold font-bold px-2 py-0.5 rounded border border-blue-500/10 bg-blue-500/5">{item.year}</span>
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TEAM & INSTRUCTORS SHOWCASE */}
      <section className="text-center space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Meet Our Teachers</span>
          <h2 className="font-outfit font-bold text-3xl text-slate-900 dark:text-white">Expert Mentors & Faculty</h2>
          <p className="text-sm text-slate-500">Professionals teaching core mathematics, sciences, and modern computing tools.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AI_IT_COURSES.slice(0, 3).map((course, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden glass-panel text-left flex flex-col justify-between h-[360px]">
              {/* Photo Placeholder */}
              <div className="h-44 bg-gradient-to-tr from-primary-blue-dark to-slate-900 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                     style={{ backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop')` }} />
                <div className="relative z-10 w-20 h-20 rounded-full bg-slate-950/40 border border-white/10 flex items-center justify-center font-outfit text-white font-extrabold text-2xl shadow-lg">
                  {course.instructorName.charAt(5)}
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white">{course.instructorName}</h4>
                  <p className="text-[10px] text-primary-blue-light dark:text-gold uppercase font-bold tracking-widest">{course.instructorRole}</p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Leads classes in **{course.title}**, supervising project designs, practical homework metrics, and defense sessions.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="p-8 sm:p-12 rounded-3xl glass-panel border border-blue-500/10 text-center space-y-6">
        <h3 className="font-outfit font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">Ready to elevate your learning journey?</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Submit your online registration form today. The admission desk will verify document requirements and schedules.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/admissions"
            className="px-6 py-3 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all shadow-md"
          >
            Apply Online Admissions
          </Link>
          <Link
            href="/courses"
            className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/40 dark:bg-dark-card/40 text-slate-800 dark:text-white text-xs font-bold transition-all"
          >
            Browse Course Packages
          </Link>
        </div>
      </section>

    </div>
  );
}
