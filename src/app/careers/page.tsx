"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, GraduationCap, Send, CheckCircle, Upload } from "lucide-react";

interface JobOpening {
  id: number;
  title: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  department: "Tech & AI" | "Academic Coaching" | "Administration";
  desc: string;
  requirements: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 1,
    title: "Senior Python & AI Agent Trainer",
    type: "Part-time",
    department: "Tech & AI",
    desc: "Teach Agentic AI tools (CrewAI, LangGraph) and Python automation scripts to weekend student cohorts.",
    requirements: [
      "Extensive Python scripting experience.",
      "Hands-on building with LangChain or CrewAI.",
      "Excellent lecture presentation and mentorship skills."
    ]
  },
  {
    id: 2,
    title: "Secondary Grade Science Tutor (Physics/Chemistry)",
    type: "Part-time",
    department: "Academic Coaching",
    desc: "Conduct conceptual coaching lectures for Grade 9 & 10 Matric and Cambridge student batches on weekdays.",
    requirements: [
      "Prior coaching experience with Karachi board or O-Levels syllabus.",
      "Clear explanation of chemical reactions and physics mechanics.",
      "Patience and base-building teaching capabilities."
    ]
  },
  {
    id: 3,
    title: "Full-Stack Web Dev Instructor",
    type: "Contract",
    department: "Tech & AI",
    desc: "Deliver lectures on Next.js, React, Node.js, and Tailwind CSS. Grade student defense portfolios.",
    requirements: [
      "At least 2 years build history with Next.js/React frameworks.",
      "Comfortable teaching responsive CSS design and database setups.",
      "Ability to guide students through deployment tools like Git & Vercel."
    ]
  },
  {
    id: 4,
    title: "Junior IT & Office Admin Assistant",
    type: "Full-time",
    department: "Administration",
    desc: "Manage weekday admission desks, parent inquiries, and laboratory schedules.",
    requirements: [
      "Strong computer literacy (Google Sheets, email tools).",
      "Polite phone, WhatsApp, and physical counseling communication.",
      "Detail-oriented management of student records."
    ]
  }
];

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [cvFile, setCvFile] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Senior Python & AI Agent Trainer",
    cover: ""
  });

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      try {
        const response = await fetch("/api/careers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            position: formData.position,
            cover: formData.cover || "",
          })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setSubmitted(true);
          setCvFile("");
          setFormData({ name: "", email: "", phone: "", position: "Senior Python & AI Agent Trainer", cover: "" });
          setTimeout(() => {
            setSubmitted(false);
          }, 8000);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCvFile(e.target.files[0].name);
    }
  };

  return (
    <div className="w-full flex flex-col gap-20 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">WE ARE HIRING</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Join the Team at <span className="text-gradient-blue dark:text-gradient-gold">THE STUDENT SPACE</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Help us train the next generation of students in Karachi. Share your expertise in coaching or futuristic AI.
        </p>
      </section>

      {/* 2. JOB LISTINGS & FORM */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left Column: Job Cards */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-outfit font-bold text-xl text-slate-900 dark:text-white">Active Openings</h3>
          
          <div className="space-y-4">
            {JOB_OPENINGS.map((job) => (
              <div 
                key={job.id} 
                className="p-6 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800 space-y-4 hover:border-primary-blue/20 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-primary-blue-light dark:text-gold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/10">
                      {job.department}
                    </span>
                    <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white mt-1.5">{job.title}</h4>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-lg">
                    {job.type}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{job.desc}</p>
                
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Candidate Requirements</p>
                  <ul className="list-disc pl-4 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Application Form */}
        <div className="lg:col-span-5">
          <div className="p-8 rounded-3xl glass-panel border border-blue-500/20 shadow-xl space-y-6 sticky top-28">
            <div className="space-y-1.5">
              <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white">Apply for a Position</h3>
              <p className="text-[11px] text-slate-400">Upload your CV profile. Our HR administrator will schedule phone screens.</p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-outfit font-bold text-slate-950 dark:text-white">Application Received!</h4>
                <p className="text-xs text-slate-500">We have recorded your details for **{formData.position}**. Our recruitment desk will call you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-400">WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="e.g. 03221761566"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-400">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="yourname@gmail.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Target Position</label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400"
                  >
                    {JOB_OPENINGS.map(j => (
                      <option key={j.id} value={j.title}>{j.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Upload CV (PDF/DOC)</label>
                  <div className="relative border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/40 text-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="space-y-1.5 text-slate-500">
                      <Upload className="w-5 h-5 mx-auto text-primary-blue-light" />
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        {cvFile ? cvFile : "Click to select CV document"}
                      </p>
                      <p className="text-[9px]">Max file size: 5MB</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Cover Bio / Notes</label>
                  <textarea
                    rows={4}
                    value={formData.cover}
                    onChange={(e) => setFormData({...formData, cover: e.target.value})}
                    placeholder="Short summary of teaching experience..."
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
        </div>

      </section>

    </div>
  );
}
