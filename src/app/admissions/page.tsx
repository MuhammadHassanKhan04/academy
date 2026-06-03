"use client";

import React, { useState } from "react";
import { 
  FileText, ArrowRight, ClipboardCheck, Users2, ShieldCheck, 
  Search, CheckCircle2, AlertCircle, Sparkles, Send 
} from "lucide-react";
import confetti from "canvas-confetti";

export default function AdmissionsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [trackerId, setTrackerId] = useState("");
  const [trackerResult, setTrackerResult] = useState<any>(null);
  const [trackerError, setTrackerError] = useState(false);

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    programType: "agentic-ai",
    slot: "weekend-morning",
    academicHistory: ""
  });

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.studentName && formData.phone) {
      try {
        const response = await fetch("/api/admissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName: formData.studentName,
            parentName: formData.parentName,
            phone: formData.phone,
            email: formData.email || "",
            programType: formData.programType,
            slot: formData.slot,
            academicHistory: formData.academicHistory || "",
          })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setFormSubmitted(true);

          // Trigger canvas confetti celebration!
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });

          setFormData({
            studentName: "",
            parentName: "",
            phone: "",
            email: "",
            programType: "agentic-ai",
            slot: "weekend-morning",
            academicHistory: ""
          });

          setTimeout(() => {
            setFormSubmitted(false);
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

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackerError(false);
    setTrackerResult(null);

    // Mock search logic
    const sanitized = trackerId.trim().toUpperCase();
    if (sanitized === "STS-2026-94") {
      setTrackerResult({
        id: "STS-2026-94",
        name: "Zeeshan Ahmed",
        program: "Agentic AI & Web Dev Combo",
        status: "vetting",
        steps: [
          { name: "Online Form Submitted", status: "completed", date: "May 24, 2026" },
          { name: "Document Verification", status: "completed", date: "May 25, 2026" },
          { name: "Counselor Vetting Call", status: "in-progress", date: "Pending" },
          { name: "Batch Seat Confirmed", status: "pending", date: "Pending" }
        ]
      });
    } else if (sanitized.length > 0) {
      setTrackerError(true);
    }
  };

  return (
    <div className="w-full flex flex-col gap-20 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">REGISTRATION OFFICE</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Online <span className="text-gradient-blue dark:text-gradient-gold">Admissions Portal</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Begin your enrollment today. Follow the simple steps to claim slots and calculate upfront discounts.
        </p>
      </section>

      {/* 2. ADMISSION STEPS */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {[
          {
            icon: FileText,
            step: "Step 01",
            title: "Submit Form",
            desc: "Fill out the online application below, providing email, phone, and grade choices."
          },
          {
            icon: Users2,
            step: "Step 02",
            title: "Counselor Call",
            desc: "Our admission desk calls on WhatsApp to align slots and installment structures."
          },
          {
            icon: ClipboardCheck,
            step: "Step 03",
            title: "Documents",
            desc: "Submit CNIC/B-Form copies and prior report cards at the Johar campus desk."
          },
          {
            icon: ShieldCheck,
            step: "Step 04",
            title: "Seat Confirmed",
            desc: "Claim student card, laboratory credentials, and login batch schedules."
          }
        ].map((item, idx) => (
          <div key={idx} className="p-6 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between h-56">
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/5 dark:bg-blue-900/20 border border-blue-500/10 flex items-center justify-center text-primary-blue-light dark:text-gold">
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{item.step}</span>
            </div>
            <div>
              <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white mb-1.5">{item.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 3. APPLICATION FORM & APPLICATION TRACKER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Form Panel */}
        <div className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-blue-500/20 shadow-xl space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white flex items-center gap-1.5">
              Online Registration <Sparkles className="w-5 h-5 text-gold fill-gold" />
            </h3>
            <p className="text-xs text-slate-500">Apply to reserve weekday coaching seats or weekend AI lab computers.</p>
          </div>

          {formSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
              <h3 className="font-outfit font-bold text-lg text-slate-950 dark:text-white">Admissions Vetting Triggered!</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Thank you for applying. We have generated a temporary tracker log. Our Karachi coordinator will call on **{formData.phone}** to finalize document requirements.
              </p>
              <div className="p-3 bg-white/50 dark:bg-slate-950/40 rounded-xl border border-slate-200/50 inline-block text-xs font-bold text-slate-600 dark:text-slate-400">
                Your Mock Tracker ID: <span className="text-primary-blue-light dark:text-gold">STS-2026-94</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAdmissionSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                    placeholder="Enter student name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Father / Parent Name</label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                    placeholder="Father/Guardian name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">WhatsApp / Phone</label>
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
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Select Curriculum Program</label>
                  <select
                    value={formData.programType}
                    onChange={(e) => setFormData({...formData, programType: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400 font-bold"
                  >
                    <option value="agentic-ai">Agentic AI (Weekend)</option>
                    <option value="generative-ai">Generative AI (Weekend)</option>
                    <option value="web-dev">Web Development (Weekend)</option>
                    <option value="app-dev">App Development (Weekend)</option>
                    <option value="coaching-matric">Grade 9-10 Coaching (Weekdays)</option>
                    <option value="coaching-primary">Grade 5-8 Coaching (Weekdays)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Preferred Batch slot</label>
                  <select
                    value={formData.slot}
                    onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400"
                  >
                    <option value="weekend-morning">Sat-Sun Morning (9:00 AM - 11:00 AM)</option>
                    <option value="weekend-noon">Sat-Sun Noon (12:00 PM - 2:00 PM)</option>
                    <option value="weekday-evening">Mon-Fri Evening (3:30 PM - 5:30 PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-400">Prior Grade & School / Remarks</label>
                <textarea
                  rows={4}
                  value={formData.academicHistory}
                  onChange={(e) => setFormData({...formData, academicHistory: e.target.value})}
                  placeholder="e.g. Completed Class 8 with A grade. Intercepting Python basics."
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white font-bold transition-all text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Submit Admission Application
              </button>
            </form>
          )}

        </div>

        {/* Right Tracker Panel */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Tracker search block */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
            <div>
              <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <Search className="w-5 h-5 text-gold" /> Application Tracker
              </h3>
              <p className="text-[10px] text-slate-400">Inquire status. Search using tracker ID: **STS-2026-94**</p>
            </div>

            <form onSubmit={handleTrackSearch} className="flex gap-2 text-xs">
              <input
                type="text"
                required
                placeholder="Enter STS-XXXX-XX tracker ID"
                value={trackerId}
                onChange={(e) => setTrackerId(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white font-bold cursor-pointer"
              >
                Track
              </button>
            </form>

            {/* Error state */}
            {trackerError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-[11px] text-red-500 flex gap-2 items-center">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>Application ID not found. Ensure typing exact mock ID: **STS-2026-94**</span>
              </div>
            )}

            {/* Result display */}
            {trackerResult && (
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Applicant Logs</p>
                  <p className="font-bold text-slate-900 dark:text-white">{trackerResult.name}</p>
                  <p className="text-[10px] text-primary-blue-light dark:text-gold font-bold">{trackerResult.program}</p>
                </div>

                <div className="space-y-3.5">
                  {trackerResult.steps.map((step: any, idx: number) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5 ${
                        step.status === "completed" 
                          ? "bg-emerald-500/10 text-emerald-500" 
                          : step.status === "in-progress" 
                          ? "bg-blue-500/10 text-blue-500 animate-pulse" 
                          : "bg-slate-200/50 dark:bg-slate-800 text-slate-400"
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200 leading-tight">{step.name}</p>
                        <p className="text-[9px] text-slate-400">{step.date} | Status: <span className="capitalize font-semibold">{step.status}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* List of Documents */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white">Required Documents List</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li className="flex gap-2 items-center"><CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" /> Copy of B-Form / CNIC of student</li>
              <li className="flex gap-2 items-center"><CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" /> Copy of CNIC card of parent/guardian</li>
              <li className="flex gap-2 items-center"><CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" /> 2 Passport-sized photographs</li>
              <li className="flex gap-2 items-center"><CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" /> Copy of previous class marks-sheet</li>
            </ul>
          </div>

        </div>

      </section>

    </div>
  );
}
