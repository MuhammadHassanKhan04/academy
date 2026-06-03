"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, ArrowRight, BookOpen, Users, CheckCircle, GraduationCap, 
  MapPin, Phone, Star, ShieldCheck, Cpu, Code, Layers, FileText, ChevronLeft, ChevronRight 
} from "lucide-react";
import { AI_IT_COURSES, COACHING_CLASSES, COACHING_SUBJECTS } from "@/data/coursesData";

// Testimonials Data
const TESTIMONIALS = [
  {
    name: "Syed Bilal",
    role: "Agentic AI Student",
    review: "The Agentic AI course completely changed my perspective on automation. I built 3 working multi-agent systems during my final class defense. The labs here are fully equipped!",
    stars: 5,
    tag: "AI Skill"
  },
  {
    name: "Ayesha Fatima",
    role: "Class 9th Student",
    review: "THE STUDENT SPACE has a very friendly environment. The teachers make complex Mathematics and Chemistry formulas so easy to grasp. My grades went from B to A+!",
    stars: 5,
    tag: "Coaching"
  },
  {
    name: "Mrs. Farooq",
    role: "Parent of Grade 8 Student",
    review: "I am amazed by how they combine traditional secondary school coaching with computational coding skills. My son is preparing for exams and writing Python scripts at the same time!",
    stars: 5,
    tag: "Parent"
  },
  {
    name: "Mohammad Harris",
    role: "Web Development Graduate",
    review: "The React & Next.js curriculum matches international web standards. I built a complete e-commerce product in my final month. Now I am working as a freelance web engineer.",
    stars: 5,
    tag: "Career"
  }
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [filterType, setFilterType] = useState<"all" | "ai" | "coaching">("all");

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Filter courses for preview
  const coursePreview = AI_IT_COURSES.slice(0, 3);

  return (
    <div className="w-full flex flex-col gap-24 relative z-10 overflow-hidden">
      
      {/* 1. HERO SECTION WITH FULL BG IMAGE */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-20 px-4 md:px-8 overflow-hidden rounded-b-[40px] border-b border-slate-200 dark:border-slate-800 shadow-xl">
        {/* Full Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="THE STUDENT SPACE Students and Faculty background"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Elegant overlay for readability */}
          <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/90" />
        </div>

        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary-blue-light/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-gold-light/5 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8 w-full">
          
          {/* Badge */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-primary-blue/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 text-gold fill-gold" />
              Admissions Open 2026-27
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-outfit font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight text-white drop-shadow-md"
          >
            Empowering Students with <span className="text-yellow-400">Modern Education</span> & AI Skills
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-medium"
          >
            Comprehensive coaching classes from **Grade 5 to 10** (Matric / Cambridge) combined with cutting-edge **Advanced AI, Web Dev, & App Development** certificate courses.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center pt-2"
          >
            <Link
              href="/courses"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-light hover:from-primary-blue-light hover:to-primary-blue text-white text-sm font-bold shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 btn-cyber"
            >
              Explore Courses <ArrowRight className="w-4.5 h-4.5" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-sm font-bold shadow-sm backdrop-blur-md transition-all"
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Floating Badges for Visual Interest */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-xl text-xs text-white flex items-center gap-2">
              <GraduationCap className="w-4.5 h-4.5 text-yellow-400" />
              <span className="font-extrabold">Top-Tier Coaching</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-xl text-xs text-white flex items-center gap-2">
              <Star className="w-4.5 h-4.5 text-yellow-400 fill-yellow-400" />
              <span className="font-extrabold">Advanced AI Labs</span>
            </div>
          </div>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-8 max-w-xl mx-auto border-t border-white/10"
          >
            <div>
              <span className="block text-2xl sm:text-3xl font-black font-outfit text-yellow-400">100%</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-300 uppercase tracking-wider">Concept Oriented</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-black font-outfit text-yellow-400">9+</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-300 uppercase tracking-wider">Tech Programs</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-black font-outfit text-yellow-400">500+</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-300 uppercase tracking-wider">Trained Alumni</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Animated visual */}
          <div className="relative order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl overflow-hidden glass-panel border border-blue-500/20 p-2 shadow-xl group">
              <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-slate-950/90 to-slate-900/90 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                {/* Visual background */}
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 group-hover:scale-105 transition-transform duration-700" 
                     style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop')` }} />
                
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mx-auto">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h4 className="font-outfit font-extrabold text-white text-lg">THE STUDENT SPACE MISSION</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    \"Bridging standard institutional curricula with artificial intelligence. We prepare students not just to pass exams, but to innovate on global technology templates.\"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Intro Text */}
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">About Our Academy</span>
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">
              Shaping Tomorrow's Tech Pioneers Today
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              **THE STUDENT SPACE** is a Karachi-based education ecosystem. We believe that coding and logical thinking are as crucial as core mathematics and science. Our students receive conceptual secondary coaching during weekdays, and explore professional coding, generative frameworks, and AI workflows over immersive weekend labs.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-2 items-start text-sm">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Conceptual Coaching</h4>
                  <p className="text-[11px] text-slate-400">Class 5th - 10th</p>
                </div>
              </div>
              <div className="flex gap-2 items-start text-sm">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">AI lab modules</h4>
                  <p className="text-[11px] text-slate-400">Agentic AI & GenAI</p>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary-blue-light dark:text-gold hover:underline text-sm font-bold group"
              >
                Read Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="bg-slate-100/50 dark:bg-dark-card/20 py-20 border-y border-slate-200/50 dark:border-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Why Choose Us</span>
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">Why Parents & Students Trust Us</h2>
            <p className="text-sm text-slate-500">We integrate physical standard classrooms with digital-first conceptual paradigms.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Experienced Teachers",
                desc: "Instructors from top engineering and educational platforms guiding students with care."
              },
              {
                icon: ShieldCheck,
                title: "Affordable Fees",
                desc: "Reasonable monthly tuition packages with an exclusive 25% discount on full one-shot payment."
              },
              {
                icon: Cpu,
                title: "Modern AI Education",
                desc: "Hands-on projects covering Large Language Models, agent structures, and coding dashboards."
              },
              {
                icon: Layers,
                title: "Practical Learning",
                desc: "Say goodbye to rote learning. We build projects, run tests, and host mock review presentations."
              },
              {
                icon: CheckCircle,
                title: "Friendly Environment",
                desc: "Interactive classrooms, digital lab slots, and positive developer-vibes mentorship."
              },
              {
                icon: Code,
                title: "Project-Based Grading",
                desc: "Every course requires building real apps, websites, or automation scripts to secure certificates."
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl glass-card flex flex-col gap-4 text-left border border-slate-200/80 dark:border-slate-800"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-blue/5 dark:bg-blue-900/20 border border-blue-500/10 flex items-center justify-center text-primary-blue-light dark:text-gold">
                  <card.icon className="w-5 h-5" />
                </div>
                <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white">{card.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COACHING CLASSES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Grade 5 to 10 Academic Coaching</span>
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">
              Syllabus Coaching for Exceptional Results
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We offer deep-dive coaching packages for Matric and Cambridge students. Our core focus is conceptual clarity, weekly quiz metrics, and board paper analytics.
            </p>

            <div className="space-y-3.5">
              {COACHING_SUBJECTS.map((subject) => (
                <div key={subject.name} className="flex gap-3 items-center text-xs p-3 rounded-xl border border-slate-200/60 dark:border-slate-800/80 bg-white/40 dark:bg-dark-card/30">
                  <span className="text-lg">{subject.icon}</span>
                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-slate-200">{subject.name}</h5>
                    <p className="text-[10px] text-slate-400">{subject.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Grades Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COACHING_CLASSES.map((classData) => (
              <div 
                key={classData.grade}
                className="p-6 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between h-44 hover:border-primary-blue/30 transition-all text-left"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-primary-blue-light dark:text-gold tracking-widest block mb-1">{classData.age}</span>
                  <h4 className="font-outfit font-extrabold text-lg text-slate-900 dark:text-white">{classData.grade}</h4>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">Focus: {classData.focus}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. AI & IT COURSES SECTION */}
      <section className="bg-slate-100/50 dark:bg-dark-card/20 py-20 border-y border-slate-200/50 dark:border-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16">
            <div className="space-y-3 text-left">
              <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Advanced Courses</span>
              <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">Futuristic AI & IT Certificates</h2>
              <p className="text-sm text-slate-500">Get ahead of the global job market with project-centered practical programs.</p>
            </div>
            <Link
              href="/courses"
              className="px-6 py-3 rounded-xl border border-primary-blue/20 bg-primary-blue/5 text-primary-blue-light hover:bg-primary-blue hover:text-white text-xs font-bold transition-all"
            >
              View All 9 Courses
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursePreview.map((course) => (
              <motion.div
                key={course.slug}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden glass-panel flex flex-col justify-between h-[420px] text-left"
              >
                {/* Header card visual */}
                <div className="p-6 bg-gradient-to-tr from-primary-blue/10 via-primary-blue/5 to-transparent border-b border-slate-200/50 dark:border-slate-800/80">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black uppercase text-gold bg-gold-dark/10 px-2.5 py-1 rounded-full border border-gold-dark/20">{course.duration}</span>
                    <span className="text-xs font-extrabold text-primary-blue-light">Rs. {course.monthlyFee}/month</span>
                  </div>
                  <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white mb-2">{course.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{course.tagline}</p>
                </div>

                {/* Description and tags */}
                <div className="p-6 flex-1 flex flex-col gap-4 justify-between">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {course.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {course.tools.slice(0, 3).map((tool) => (
                        <span key={tool} className="text-[9px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">One-shot payment: 25% OFF</span>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all inline-flex items-center gap-1"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full text-center">
        <div className="max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Reviews & Success Stories</span>
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">What Students & Parents Say</h2>
          <p className="text-sm text-slate-500">Real feedback from our digital skills classes and school coaching batches.</p>
        </div>

        {/* Carousel container */}
        <div className="max-w-3xl mx-auto relative px-12 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl glass-panel border border-blue-500/10 shadow-lg text-left space-y-6 relative"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  {[...Array(TESTIMONIALS[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-blue-500/10 text-primary-blue-light">
                  {TESTIMONIALS[activeTestimonial].tag}
                </span>
              </div>
              <p className="text-base italic text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                “{TESTIMONIALS[activeTestimonial].review}”
              </p>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-blue/10 dark:bg-blue-900/30 flex items-center justify-center text-primary-blue-light dark:text-gold font-bold">
                  {TESTIMONIALS[activeTestimonial].name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">{TESTIMONIALS[activeTestimonial].name}</h4>
                  <p className="text-[10px] text-slate-400">{TESTIMONIALS[activeTestimonial].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button
            onClick={handlePrevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card border border-blue-500/20 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary-blue hover:text-white cursor-pointer transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card border border-blue-500/20 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary-blue hover:text-white cursor-pointer transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="bg-slate-100/50 dark:bg-dark-card/20 py-20 border-y border-slate-200/50 dark:border-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">Gallery Portfolio</span>
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">Modern Lab Setup & Interactive Learning</h2>
            <p className="text-sm text-slate-500">Explore visual logs of our high-speed computers, programming workspaces, and labs.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                url: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=400&auto=format&fit=crop",
                title: "Student Coding Workstations"
              },
              {
                url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop",
                title: "Advanced AI Lab Setup"
              },
              {
                url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=400&auto=format&fit=crop",
                title: "Weekly Presentation Slot"
              }
            ].map((img, idx) => (
              <div
                key={idx}
                className="h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 relative group cursor-pointer shadow"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${img.url}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity" />
                <div className="absolute bottom-4 left-4 text-left z-10">
                  <h4 className="font-outfit font-bold text-white text-base leading-tight">{img.title}</h4>
                  <p className="text-[10px] text-gold uppercase tracking-wider font-extrabold">THE STUDENT SPACE CAMPUS</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/gallery"
            className="px-6 py-3 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all shadow-md inline-block"
          >
            Explore Complete Gallery
          </Link>
        </div>
      </section>

      {/* 8. CALL TO ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full text-center">
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-r from-primary-blue via-primary-blue-dark to-slate-950 border border-blue-400/20 text-white relative overflow-hidden shadow-2xl">
          
          {/* Animated Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1.5s" }} />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-black tracking-widest text-gold uppercase bg-gold-dark/10 px-3.5 py-1.5 rounded-full border border-gold/20 inline-block">
              Registration Desk Open
            </span>
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight">
              Join THE STUDENT SPACE Today
            </h2>
            <p className="text-sm text-blue-100 max-w-md mx-auto leading-relaxed">
              Enroll now to avail of early bird tuition packages. Upgrade your child's math scores and coding profile in parallel.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link
                href="/admissions"
                className="px-8 py-3.5 rounded-xl bg-gold hover:bg-yellow-400 text-slate-900 text-sm font-extrabold shadow-lg hover:shadow-yellow-400/20 transition-all cursor-pointer"
              >
                Apply Online
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-all"
              >
                Call Support Desk
              </Link>
            </div>
            <p className="text-[10px] text-blue-200">
              *25% discount applicable for standard upfront yearly or one-shot complete course registration.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
