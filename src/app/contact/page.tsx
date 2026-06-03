"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Phone, MessageSquare, MapPin, Mail, Clock, 
  Send, CheckCircle, HelpCircle 
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Admissions Inquiry",
    message: ""
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email || "",
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
          })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setSubmitted(true);
          setFormData({ name: "", email: "", phone: "", subject: "Admissions Inquiry", message: "" });
          setTimeout(() => setSubmitted(false), 8000);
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

  const whatsappUrl = "https://wa.me/923221761566?text=Hi%20THE%20STUDENT%20SPACE,%20I%20want%20to%20inquire%20about%20your%20coaching%20classes%20and%20AI%20courses.";

  return (
    <div className="w-full flex flex-col gap-20 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. HEADER BANNER WITH BACKGROUND IMAGE */}
      <section className="relative rounded-3xl overflow-hidden min-h-[250px] flex items-end p-8 md:p-12 border border-slate-200 shadow-xl group">
        {/* Background Image with elegant overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="THE STUDENT SPACE Campus"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>
        
        {/* Banner Content */}
        <div className="relative z-10 w-full text-left space-y-3">
          <span className="inline-block text-[10px] font-black tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/30 uppercase">
            Get In Touch
          </span>
          <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Contact Our Support Desk
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Have questions about the syllabus, schedules, or installment plans? Drop us a query or call us directly.
          </p>
        </div>
      </section>

      {/* 2. INFOCARDS GRID */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: Phone,
            title: "Call Direct",
            desc: "0322 1761566",
            sub: "Support hours: 9 AM - 9 PM",
            link: "tel:03221761566"
          },
          {
            icon: MessageSquare,
            title: "WhatsApp Chat",
            desc: "0322 1761566",
            sub: "Average reply: Under 10 mins",
            link: whatsappUrl
          },
          {
            icon: Mail,
            title: "Email Queries",
            desc: "info@thestudentspace.pk",
            sub: "Official reply within 24h",
            link: "mailto:info@thestudentspace.pk"
          },
          {
            icon: MapPin,
            title: "Campus Location",
            desc: "Gulistan-e-Johar, Karachi",
            sub: "W-003, Haroon Royal City Phase 3",
            link: "https://maps.google.com"
          }
        ].map((card, idx) => (
          <a
            key={idx}
            href={card.link}
            target={idx === 1 || idx === 3 ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="p-6 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800 text-left space-y-4 flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-blue/5 dark:bg-blue-900/20 border border-blue-500/10 flex items-center justify-center text-primary-blue-light dark:text-gold">
              <card.icon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-outfit font-bold text-sm text-slate-400">{card.title}</h4>
              <p className="font-outfit font-extrabold text-base text-slate-900 dark:text-white leading-tight">{card.desc}</p>
              <p className="text-[10px] text-slate-500 leading-normal">{card.sub}</p>
            </div>
          </a>
        ))}
      </section>

      {/* 3. CONTACT FORM & GOOGLE MAPS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Form Panel */}
        <div className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-blue-500/20 shadow-xl space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-outfit font-bold text-2xl text-slate-900 dark:text-white">Send Us a Message</h3>
            <p className="text-xs text-slate-500">Fill in the fields below. A counselor will review your request and get back shortly.</p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
              <h4 className="font-outfit font-bold text-slate-950 dark:text-white">Message Dispatched Successfully!</h4>
              <p className="text-xs text-slate-500">Thank you for writing. We have received your query about **{formData.subject}** and will reach out to you on **{formData.phone}**.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Phone / WhatsApp Number</label>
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
                  <label className="font-bold text-slate-400">Subject Category</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none text-slate-400"
                  >
                    <option value="Admissions Inquiry">Admissions Inquiry</option>
                    <option value="Advanced AI Syllabus">Advanced AI Syllabus details</option>
                    <option value="Installment Plans">Installment Plans query</option>
                    <option value="Schedule Timings">Schedule timings & slots</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-400">Message Description</label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us what you want to inquire about..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-primary-blue-light resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white font-bold transition-all text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Dispatch Message
              </button>
            </form>
          )}

        </div>

        {/* Maps & Address Details */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="p-6 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-outfit font-bold text-lg text-slate-900 dark:text-white">Campus Hours & Address</h4>
            
            <div className="space-y-3.5 text-xs text-slate-500 leading-relaxed">
              <div className="flex gap-2 items-start">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">Address Location</p>
                  <p>W-003 Ground Floor, Haroon Royal City Phase 3, Block 17, Gulistan-e-Johar, Karachi, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-2 items-start">
                <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">Working Shifts</p>
                  <p>Coaching Batches: Mon to Fri | 3:00 PM - 8:00 PM</p>
                  <p>AI & IT Labs: Sat & Sun | 9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Large Maps embed */}
          <div className="flex-1 w-full min-h-[220px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
            <iframe
              title="THE STUDENT SPACE Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.3242250165586!2d67.12648757597193!3d24.909062342828357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33923ef1f0ec9%3A0xc62283e5898d2873!2sGulistan-e-Johar%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1716584210452!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </section>

    </div>
  );
}
