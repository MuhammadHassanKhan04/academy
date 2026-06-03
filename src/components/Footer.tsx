"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  GraduationCap, Phone, MapPin, Mail, Clock, Send, CheckCircle2 
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      try {
        const response = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() })
        });

        const resData = await response.json().catch(() => ({}));

        if (response.ok) {
          setSubmitted(true);
          setEmail("");
          setTimeout(() => setSubmitted(false), 5000);
        } else if (resData.errorType === "SMTP_NOT_CONFIGURED") {
          alert("🔧 SMTP Email Setup Needed:\n\nEmail sending is ready, but you need to add your Gmail App Password to the '.env.local' file.\n\nPlease follow the setup instructions in the .env.local file to activate live forms.");
        } else {
          alert("Subscription failed. Error: " + (resData.message || "Unknown error") + "\n\nPlease WhatsApp us at 0322 1761566.");
        }
      } catch (err) {
        console.error("Submission error:", err);
        alert("An error occurred. Please contact us on WhatsApp at 0322 1761566.");
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-dark-bg border-t border-slate-800 dark:border-blue-900/20 pt-16 pb-8 relative z-10">
      
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="THE STUDENT SPACE Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-extrabold text-base tracking-wider text-white">
                  THE STUDENT SPACE
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold">
                  Learn • Grow • Succeed
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering students from Grade 5 to 10 with conceptual school syllabus coaching, alongside futuristic, job-ready Agentic AI, Generative AI, and core IT skillsets.
            </p>

            {/* Social media */}
            <div className="flex items-center gap-3">
              {[
                { 
                  name: "Facebook", 
                  href: "https://facebook.com",
                  svg: <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
                },
                { 
                  name: "Twitter", 
                  href: "https://twitter.com",
                  svg: <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                },
                { 
                  name: "Instagram", 
                  href: "https://instagram.com",
                  svg: <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                },
                { 
                  name: "LinkedIn", 
                  href: "https://linkedin.com",
                  svg: <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                },
                { 
                  name: "YouTube", 
                  href: "https://youtube.com",
                  svg: <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-primary-blue text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 border border-slate-700/50 hover:border-blue-400/20"
                  aria-label={social.name}
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-outfit font-bold text-white text-base tracking-wide mb-6 uppercase border-l-2 border-primary-blue-light pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Courses & Fee", href: "/courses" },
                { label: "Online Admissions", href: "/admissions" },
                { label: "Fee Structure", href: "/fees" },
                { label: "Gallery Portfolio", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-1.5 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Extra & Legal */}
          <div>
            <h4 className="font-outfit font-bold text-white text-base tracking-wide mb-6 uppercase border-l-2 border-primary-blue-light pl-3">
              Resources & Legal
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Events & Workshops", href: "/events" },
                { label: "Blog & News Updates", href: "/blog" },
                { label: "Student & Parent Reviews", href: "/testimonials" },
                { label: "Frequently Asked FAQs", href: "/faqs" },
                { label: "Careers & Hiring", href: "/careers" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-1.5 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Maps */}
          <div className="space-y-6">
            <h4 className="font-outfit font-bold text-white text-base tracking-wide uppercase border-l-2 border-primary-blue-light pl-3">
              Campus Location
            </h4>
            
            {/* Short details */}
            <div className="space-y-3.5 text-sm">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs leading-relaxed">
                  W-003 Ground Floor, Haroon Royal City Phase 3, Block 17, Gulistan-e-Johar, Karachi, Pakistan
                </span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:03221761566" className="text-slate-400 hover:text-white transition-colors">
                  0322 1761566
                </a>
              </div>
            </div>

            {/* Maps iframe */}
            <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
              <iframe
                title="THE STUDENT SPACE Google Maps"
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

        </div>

        {/* Divider & Newsletter */}
        <div className="border-t border-slate-800 pt-8 pb-4 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Newsletter Form */}
          <div className="w-full lg:w-auto">
            <h5 className="font-outfit font-bold text-white text-sm mb-2 text-center lg:text-left">
              Subscribe to our AI Newsletter
            </h5>
            <p className="text-xs text-slate-400 mb-4 text-center lg:text-left">
              Receive tips, AI tools updates, and schedules directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto lg:mx-0">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 text-white text-xs border border-slate-700 focus:outline-none focus:border-primary-blue-light transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-blue-dark text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold" /> Subscribed
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Submit
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Copyright info */}
          <div className="text-center lg:text-right space-y-1">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} THE STUDENT SPACE. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-400">
              Build By <span className="text-gold font-bold">Ikotek Solutions</span>
            </p>
            <p className="text-[10px] text-slate-500">
              Empowering next-gen student leaders. Gulistan-e-Johar, Karachi, Pakistan.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
