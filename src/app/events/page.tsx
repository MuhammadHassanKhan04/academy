"use client";

import React, { useState, useEffect } from "react";
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle, Send, X } from "lucide-react";

interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "upcoming" | "past";
  desc: string;
}

const EVENTS_LIST: EventItem[] = [
  {
    id: 1,
    title: "AI Hackathon Karachi: Multi-Agent Systems",
    date: "June 20, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "THE STUDENT SPACE Lab 1",
    type: "upcoming",
    desc: "Team up to build autonomous CrewAI teams that scrap the web, write custom documents, and generate notifications."
  },
  {
    id: 2,
    title: "Generative Art & UI Wireframing Seminar",
    date: "July 12, 2026",
    time: "1:00 PM - 3:00 PM",
    location: "Presentation Room W-003",
    type: "upcoming",
    desc: "Learn to synthesize game assets and interface frames using Midjourney and Figma workflows."
  },
  {
    id: 3,
    title: "Intro to Python Block Coding Workshop",
    date: "April 15, 2026",
    time: "2:00 PM - 4:00 PM",
    location: "THE STUDENT SPACE Lab 1",
    type: "past",
    desc: "A special weekend bootcamp helping school kids understand loops and lists using visual blocks."
  },
  {
    id: 4,
    title: "Matric Board Exams Mathematics prep",
    date: "May 10, 2026",
    time: "3:00 PM - 6:00 PM",
    location: "Main Classroom",
    type: "past",
    desc: "Mock board exam simulation solving 10 years algebra papers under standard limits."
  }
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "upcoming" | "past">("all");
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [regForm, setRegForm] = useState({ name: "", phone: "" });

  const [timeLeft, setTimeLeft] = useState({ days: 26, hours: 14, minutes: 22, seconds: 55 });

  // Simple countdown timer tick simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regForm.name && regForm.phone && registerEvent) {
      try {
        const response = await fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: regForm.name,
            phone: regForm.phone,
            eventTitle: registerEvent.title,
            eventDate: registerEvent.date,
            eventTime: registerEvent.time,
          })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setSubmitted(true);
          setRegForm({ name: "", phone: "" });
          setTimeout(() => {
            setSubmitted(false);
            setRegisterEvent(null);
          }, 6000);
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

  const filteredEvents = activeTab === "all"
    ? EVENTS_LIST
    : EVENTS_LIST.filter(item => item.type === activeTab);

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-7xl mx-auto text-left">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">COMMUNITY HUB</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Events & <span className="text-gradient-blue dark:text-gradient-gold">Workshops</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Participate in physical coding bootcamps, board exam marathons, and AI agent hacking challenges.
        </p>
      </section>

      {/* 2. FEATURED COUNTDOWN (Upcoming Hackathon) */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-primary-blue to-primary-blue-dark border border-blue-400/20 text-white relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop')` }} />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-black uppercase text-gold bg-gold-dark/15 border border-gold/20 px-3 py-1 rounded-full">Upcoming Highlight</span>
            <h2 className="font-outfit font-extrabold text-2xl sm:text-3xl">AI Hackathon Karachi: Multi-Agent Systems</h2>
            <p className="text-xs text-blue-100 leading-relaxed">
              Our premier weekend bootcamp. Assemble a team to construct functional autonomous agent workflows, resolve search tasks, and compete for certificate trophies.
            </p>
          </div>

          <div className="lg:col-span-5 text-center space-y-4 bg-slate-950/40 backdrop-blur p-6 rounded-2xl border border-white/10">
            <p className="text-[10px] uppercase font-bold text-slate-400">Time Left to Hackathon</p>
            
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: "Days", val: timeLeft.days },
                { label: "Hours", val: timeLeft.hours },
                { label: "Mins", val: timeLeft.minutes },
                { label: "Secs", val: timeLeft.seconds }
              ].map((time, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900 border border-white/5">
                  <span className="block font-outfit font-black text-lg sm:text-xl text-gold">{time.val}</span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest">{time.label}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setRegisterEvent(EVENTS_LIST[0])}
              className="w-full py-2.5 rounded-xl bg-gold hover:bg-yellow-400 text-slate-950 text-xs font-bold transition-all uppercase cursor-pointer"
            >
              Register Seat
            </button>
          </div>
        </div>
      </section>

      {/* 3. TABS SELECTOR */}
      <section className="flex justify-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-sm mx-auto w-full">
        {[
          { id: "all", label: "All Meetups" },
          { id: "upcoming", label: "Upcoming" },
          { id: "past", label: "Past Logs" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex-grow cursor-pointer ${
              activeTab === tab.id
                ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* 4. EVENTS CATALOG GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredEvents.map((item) => (
          <div 
            key={item.id}
            className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-[280px] hover:border-primary-blue/30 transition-colors shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${
                    item.type === "upcoming" 
                      ? "bg-blue-500/10 text-primary-blue-light border border-blue-500/10" 
                      : "bg-slate-200/50 dark:bg-slate-800 text-slate-400"
                  }`}>
                    {item.type}
                  </span>
                  <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white mt-2 leading-tight">{item.title}</h4>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">{item.desc}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap justify-between items-center gap-2">
              <div className="flex gap-4 text-[10px] text-slate-400">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold" /> {item.date}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gold" /> {item.location}</span>
              </div>
              
              {item.type === "upcoming" ? (
                <button
                  onClick={() => setRegisterEvent(item)}
                  className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                >
                  Register <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Event Finished</span>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* 5. REGISTRATION MODAL POPUP */}
      {registerEvent && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-3xl glass-panel border border-blue-500/20 shadow-2xl relative space-y-6">
            
            <button 
              onClick={() => setRegisterEvent(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 text-left">
              <span className="text-[10px] uppercase font-bold text-primary-blue-light dark:text-gold">Register Seat</span>
              <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white leading-tight">{registerEvent.title}</h3>
              <p className="text-[10px] text-slate-400">{registerEvent.date} | {registerEvent.time}</p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-outfit font-bold text-slate-950 dark:text-white">Seat Registered!</h4>
                <p className="text-xs text-slate-500">We have reserved a desk entry. We will dispatch class details to your WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs text-left">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm({...regForm, name: e.target.value})}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={regForm.phone}
                    onChange={(e) => setRegForm({...regForm, phone: e.target.value})}
                    placeholder="e.g. 03221761566"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Registration
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
