"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MAIN_NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Courses", path: "/courses" },
  { label: "Admissions", path: "/admissions" },
  { label: "Fee Structure", path: "/fees" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const DROPDOWN_LINKS = [
  { label: "Events & Workshops", path: "/events" },
  { label: "Blog & News", path: "/blog" },
  { label: "Student Reviews", path: "/testimonials" },
  { label: "FAQs", path: "/faqs" },
  { label: "Careers", path: "/careers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Monitor scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-2 bg-white/90 backdrop-blur-md shadow-lg border-b border-blue-500/10"
          : "py-4 bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Section - Real Image */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-14 h-14 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="The Student Space Logo"
                fill
                className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-outfit font-extrabold text-lg tracking-wider text-primary-blue leading-tight">
                THE STUDENT SPACE
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-dark">
                Learn • Grow • Succeed
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {MAIN_NAV_LINKS.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    isActive
                      ? "text-primary-blue"
                      : "text-slate-600 hover:text-primary-blue hover:bg-slate-100/50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Dropdown for extra pages */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onMouseEnter={() => setDropdownOpen(true)}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-colors duration-200 rounded-lg cursor-pointer ${
                  DROPDOWN_LINKS.some(link => pathname === link.path)
                    ? "text-primary-blue"
                    : "text-slate-600 hover:text-primary-blue hover:bg-slate-100/50"
                }`}
              >
                More
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-xl py-2 border border-blue-500/10 z-50"
                  >
                    {DROPDOWN_LINKS.map((link) => {
                      const isActive = pathname === link.path;
                      return (
                        <Link
                          key={link.path}
                          href={link.path}
                          className={`block px-4 py-2.5 text-xs font-semibold hover:bg-primary-blue/10 hover:text-primary-blue transition-colors ${
                            isActive ? "text-primary-blue bg-primary-blue/5" : "text-slate-700"
                          }`}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* CTA Button */}
            <Link
              href="/admissions"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-light hover:from-primary-blue-dark hover:to-primary-blue text-white text-sm font-bold shadow-md hover:shadow-lg hover:shadow-blue-500/20 border border-blue-400/20 transition-all btn-cyber"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-blue-500/10 bg-white/98 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
              {MAIN_NAV_LINKS.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      isActive
                        ? "bg-primary-blue/10 text-primary-blue"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="border-t border-blue-500/10 my-2 pt-2">
                <span className="block px-4 text-[10px] uppercase tracking-wider text-slate-400 font-extrabold mb-1">More Pages</span>
                {DROPDOWN_LINKS.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      className={`block px-4 py-2 rounded-lg text-xs font-semibold ${
                        isActive ? "text-primary-blue" : "text-slate-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-4 px-4">
                <Link
                  href="/admissions"
                  className="block w-full py-3 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-light text-white text-center font-extrabold shadow-md"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
