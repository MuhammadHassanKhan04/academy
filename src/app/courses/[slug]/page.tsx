"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Clock, CreditCard, Award, ArrowLeft, CheckCircle2, Cpu, Wrench, 
  HelpCircle, UserCheck, PlayCircle, Send, CheckCircle 
} from "lucide-react";
import { AI_IT_COURSES, Course } from "@/data/coursesData";

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [calcPlan, setCalcPlan] = useState<"monthly" | "oneshot">("monthly");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    slot: "weekend-morning",
    message: ""
  });

  useEffect(() => {
    if (slug) {
      const match = AI_IT_COURSES.find((c) => c.slug === slug);
      if (match) {
        setCourse(match);
      }
    }
  }, [slug]);

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white">Course Not Found</h2>
        <p className="text-slate-500 text-sm">The course slug you are trying to visit does not exist.</p>
        <Link href="/courses" className="text-primary-blue-light hover:underline font-bold text-sm">
          Return to Courses Catalog
        </Link>
      </div>
    );
  }

  // Calculate pricing values
  const durationMonths = parseInt(course.duration);
  const totalMonthsVal = isNaN(durationMonths) ? 1 : durationMonths;
  const totalMonthlyFee = course.monthlyFee * totalMonthsVal;
  const discountOneshot = totalMonthlyFee * 0.75;
  const discountSavings = totalMonthlyFee * 0.25;

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      try {
        const response = await fetch("/api/course-admission", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseName: course?.title || slug,
            courseSlug: course?.slug || slug,
            courseDuration: course?.duration || "N/A",
            courseFee: course?.monthlyFee || 0,
            studentName: formData.name,
            phone: formData.phone,
            email: formData.email || "",
            slot: formData.slot,
            message: formData.message || "",
          })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setFormSubmitted(true);
          setFormData({ name: "", email: "", phone: "", slot: "weekend-morning", message: "" });
          setTimeout(() => setFormSubmitted(false), 8000);
        } else if (resData.errorType === "SMTP_NOT_CONFIGURED") {
          alert("🔧 SMTP Email Setup Needed:\n\nEmail sending is ready, but you need to add your Gmail App Password to the '.env.local' file.\n\nPlease follow the setup instructions in the .env.local file to activate live forms.");
        } else {
          alert("Submission failed. Error: " + (resData.message || "Unknown error") + "\n\nPlease WhatsApp us at 0322 1761566.");
        }
      } catch (err) {
        console.error("Submission error:", err);
        alert("An error occurred. Please contact us on WhatsApp at 0322 1761566.");
      }
    }
  };

  // Find related courses
  const relatedCourses = AI_IT_COURSES.filter((c) => c.slug !== course.slug).slice(0, 2);

  return (
    <div className="w-full flex flex-col gap-20 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Back button */}
      <div>
        <Link 
          href="/courses"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-primary-blue dark:hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Courses
        </Link>
      </div>

      {/* 1. HERO BANNER WITH BACKGROUND IMAGE */}
      <section className="relative rounded-3xl overflow-hidden min-h-[350px] flex items-end p-6 md:p-12 border border-slate-200 shadow-xl group">
        {/* Background Image with elegant overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={course.courseImage || "/course-web-dev.png"}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>
        
        {/* Banner Content */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4 text-left">
            <span className="inline-block text-[10px] font-black tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/30 uppercase">
              {course.duration} Professional Certificate
            </span>
            <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              {course.title}
            </h1>
            <p className="text-sm sm:text-base text-yellow-300 font-bold leading-normal">
              {course.tagline}
            </p>
          </div>
          
          <div className="lg:col-span-4 flex flex-wrap gap-4 justify-start lg:justify-end pb-1">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 text-xs text-white">
              <p className="font-bold text-slate-300">Duration</p>
              <p className="font-black text-sm text-yellow-400">{course.duration}</p>
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 text-xs text-white">
              <p className="font-bold text-slate-300">Tuition Fee</p>
              <p className="font-black text-sm text-yellow-400">Rs. {course.monthlyFee}/month</p>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Financial Info */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-outfit font-bold text-2xl text-slate-900">About the Program</h2>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {course.longDescription}
          </p>

          <div className="flex flex-wrap gap-6 pt-6 border-t border-slate-200">
            <div className="flex gap-2 items-center text-xs text-slate-500">
              <Clock className="w-5 h-5 text-gold" />
              <div>
                <p className="font-bold text-slate-800">Duration</p>
                <p>{course.duration}</p>
              </div>
            </div>
            <div className="flex gap-2 items-center text-xs text-slate-500">
              <CreditCard className="w-5 h-5 text-gold" />
              <div>
                <p className="font-bold text-slate-800">Tuition Fee</p>
                <p>Rs. {course.monthlyFee}/month</p>
              </div>
            </div>
            <div className="flex gap-2 items-center text-xs text-slate-500">
              <Award className="w-5 h-5 text-gold" />
              <div>
                <p className="font-bold text-slate-800">Certification</p>
                <p>Industry Verified Certificate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Financial Card */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl glass-panel border border-blue-500/20 shadow-xl space-y-6 text-left">
            <h3 className="font-outfit font-bold text-lg text-slate-900">Fee Plan & Savings</h3>
            
            {/* Plan switcher */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs">
              <button 
                onClick={() => setCalcPlan("monthly")}
                className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${calcPlan === "monthly" ? "bg-white shadow text-primary-blue" : "text-slate-500"}`}
              >
                Monthly Plan
              </button>
              <button 
                onClick={() => setCalcPlan("oneshot")}
                className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${calcPlan === "oneshot" ? "bg-white shadow text-primary-blue" : "text-slate-500"}`}
              >
                One-Shot (25% OFF)
              </button>
            </div>

            {/* Calculations display */}
            <div className="space-y-4">
              {calcPlan === "monthly" ? (
                <div className="space-y-3.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Monthly Installment</span>
                    <span className="font-bold text-slate-800">Rs. {course.monthlyFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Months Duration</span>
                    <span className="font-bold text-slate-800">{course.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-slate-200 pt-3">
                    <span className="text-slate-800">Total Tuition Cost</span>
                    <span className="text-primary-blue-light">Rs. {totalMonthlyFee.toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Original Price</span>
                    <span className="line-through">Rs. {totalMonthlyFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Discount Rate</span>
                    <span className="font-bold text-emerald-500">25% OFF</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Your Savings</span>
                    <span className="font-bold text-emerald-500">Rs. {discountSavings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-slate-200 pt-3">
                    <span className="text-slate-800">Discounted Pay Price</span>
                    <span className="text-primary-blue-light">Rs. {discountOneshot.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>

            <a 
              href="#enrollment-form-section"
              className="block w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-light hover:from-primary-blue-dark text-white text-center text-xs font-bold shadow transition-all uppercase"
            >
              Apply Online Admissions
            </a>
          </div>
        </div>
      </section>

      {/* 2. SYLLABUS, TOOLS, CAREERS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left: Syllabus & Tools */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Syllabus */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-5.5 h-5.5 text-primary-blue-light dark:text-gold" /> Skills Students Will Learn
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {course.skills.map((skill, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/80 bg-white/40 dark:bg-dark-card/30 flex gap-2.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Wrench className="w-5 h-5 text-primary-blue-light dark:text-gold" /> Technologies & Tools Covered
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {course.tools.map((tool) => (
                <span key={tool} className="text-xs font-extrabold text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/40">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Careers */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">Career Opportunities</h3>
            <div className="flex flex-wrap gap-2">
              {course.opportunities.map((role) => (
                <span key={role} className="text-xs font-semibold text-primary-blue-light dark:text-gold bg-blue-500/5 border border-blue-500/10 px-3.5 py-1.5 rounded-xl">
                  {role}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Instructor Profile */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 text-left space-y-6">
            <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-gold" /> Course Instructor
            </h3>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-blue/10 dark:bg-blue-900/30 flex items-center justify-center text-primary-blue-light dark:text-gold font-bold text-xl">
                {course.instructorName.charAt(5)}
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">{course.instructorName}</h4>
                <p className="text-[10px] text-slate-400">{course.instructorRole}</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-4">
              Our instructors are senior industry professionals dedicated to giving students 1-on-1 practical feedback, testing metrics, and final project grading.
            </p>
          </div>

          {/* Student Projects */}
          <div className="p-6 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 text-left space-y-4">
            <h3 className="font-outfit font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-gold" /> Student Projects
            </h3>
            <div className="space-y-4 text-xs">
              {course.projects.map((proj) => (
                <div key={proj.name} className="space-y-1">
                  <p className="font-bold text-slate-800 dark:text-slate-200">{proj.name}</p>
                  <p className="text-[11px] text-slate-400 leading-normal">{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* 3. FAQS SECTION */}
      <section className="text-left space-y-6">
        <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5.5 h-5.5 text-primary-blue-light dark:text-gold" /> Course Frequently Asked Questions
        </h3>
        <div className="space-y-3.5">
          {course.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-dark-card/30 p-4 transition-all">
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-sm text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                {faq.q}
                <span>{openFaq === idx ? "—" : "+"}</span>
              </button>
              {openFaq === idx && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-2.5">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. ENROLLMENT APPLICATION FORM */}
      <section id="enrollment-form-section" className="scroll-mt-28">
        <div className="max-w-2xl mx-auto p-8 rounded-3xl glass-panel border border-blue-500/20 text-left space-y-6 shadow-2xl relative">
          
          <div className="space-y-2">
            <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white">Enroll in {course.title}</h3>
            <p className="text-xs text-slate-500">Admissions desk will confirm batch slots and install configuration.</p>
          </div>

          {formSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
              <h4 className="font-outfit font-bold text-slate-950 dark:text-white">Application Received!</h4>
              <p className="text-xs text-slate-500">We have registered your details for **{course.title}**. Our admissions representative will contact you on WhatsApp/Phone shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleEnrollSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter student name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="e.g. 03221761566"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="yourname@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Preferred Batch Slot</label>
                  <select
                    value={formData.slot}
                    onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400"
                  >
                    <option value="weekend-morning">Weekend Morning (Sat-Sun 9AM - 11AM)</option>
                    <option value="weekend-noon">Weekend Noon (Sat-Sun 12PM - 2PM)</option>
                    <option value="weekday-evening">Weekday Evening (Tue-Thu 6PM - 8PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-400">Inquiry Message (Optional)</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Ask about installments, class curriculum detail, supplier info etc."
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white font-bold transition-all text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Submit Application
              </button>
            </form>
          )}

        </div>
      </section>

      {/* 5. RELATED COURSES */}
      <section className="text-left space-y-6">
        <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">Related Technical Programs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {relatedCourses.map((c) => (
            <div key={c.slug} className="p-6 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-48">
              <div>
                <span className="text-[10px] uppercase font-bold text-primary-blue-light dark:text-gold block mb-1">{c.duration} Program</span>
                <h4 className="font-outfit font-bold text-lg text-slate-900 dark:text-white">{c.title}</h4>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{c.tagline}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Rs. {c.monthlyFee}/month</span>
                <Link
                  href={`/courses/${c.slug}`}
                  onClick={() => {
                    // Force state trigger on click of related course
                    setTimeout(() => window.scrollTo(0, 0), 100);
                  }}
                  className="text-xs font-bold text-primary-blue-light dark:text-gold hover:underline flex items-center gap-1"
                >
                  View Course Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
