"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Image as ImageIcon, ZoomIn, Info } from "lucide-react";

interface GalleryItem {
  id: number;
  url: string;
  category: "labs" | "classes" | "events" | "projects";
  title: string;
  desc: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=600&auto=format&fit=crop",
    category: "labs",
    title: "Coding Workstations",
    desc: "15+ High-speed computing desks loaded with Python, Node.js, and virtual AI wrappers."
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    category: "labs",
    title: "Advanced AI Lab",
    desc: "Collaborative workbench for writing custom LLM vector stores and testing API keys."
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop",
    category: "classes",
    title: "Coaching Concept Class",
    desc: "Matric and O-Levels science syllabus explained visually using projectors and modules."
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop",
    category: "projects",
    title: "Student Project Showcase",
    desc: "Weekly presentations where students explain their running websites and Python scripts."
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop",
    category: "events",
    title: "AI Hackathon Karachi",
    desc: "Our weekend coding hackathon where student teams built autonomous chatbot workflows."
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
    category: "classes",
    title: "Mathematics Doubt-Solve Session",
    desc: "Weekday session solving algebra matrices and trigonometric board exams papers."
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
    category: "projects",
    title: "Web Dev Project Defense",
    desc: "A Class 9 student defending a complete full-stack portfolio page built using React."
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop",
    category: "events",
    title: "Generative Art Meetup",
    desc: "Special seminar on prompt engineering and synthesized diffusion graphics."
  }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "labs" | "classes" | "events" | "projects">("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = filter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* 1. TITLE BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">CAMPUS SIGHTS</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Visual Logs & <span className="text-gradient-blue dark:text-gradient-gold">Academy Portfolio</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Have a look at our computing labs, conceptual classrooms, and active weekend workshops.
        </p>
      </section>

      {/* 2. CATEGORY TABS */}
      <section className="flex flex-wrap justify-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-xl mx-auto w-full">
        {[
          { id: "all", label: "All Sights" },
          { id: "labs", label: "AI Labs" },
          { id: "classes", label: "Classrooms" },
          { id: "events", label: "Events & Workshops" },
          { id: "projects", label: "Student Projects" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* 3. MASONRY GRID */}
      <section className="w-full">
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 relative group cursor-pointer shadow-sm hover:border-primary-blue/30"
                onClick={() => setSelectedImage(item)}
              >
                {/* Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${item.url}')` }}
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4" />
                
                {/* Details revealed on hover */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 text-left">
                  <div className="flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white border border-white/20">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-gold tracking-widest">{item.category}</span>
                    <h4 className="font-outfit font-bold text-white text-base leading-tight mt-0.5">{item.title}</h4>
                    <p className="text-[10px] text-slate-300 line-clamp-2 mt-1 leading-normal">{item.desc}</p>
                  </div>
                </div>

                {/* Constant small icon overlay */}
                <div className="absolute bottom-4 left-4 group-hover:opacity-0 transition-opacity z-5 text-left flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-black/40 backdrop-blur flex items-center justify-center text-white">
                    <ImageIcon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] text-white/95 font-bold drop-shadow-md">{item.title}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. LIGHTBOX PREVIEW MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center cursor-pointer hover:bg-slate-800 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-3xl w-full flex flex-col gap-4 text-left cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Picture frame */}
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl relative">
                <div 
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url('${selectedImage.url}')` }}
                />
              </div>

              {/* Information bottom sheet */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md space-y-2 text-slate-200">
                <span className="text-[10px] font-black uppercase text-gold tracking-widest bg-gold-dark/15 border border-gold-dark/30 px-2 py-0.5 rounded inline-block">
                  {selectedImage.category}
                </span>
                <h3 className="font-outfit font-bold text-lg text-white leading-none">{selectedImage.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed flex items-start gap-1.5 pt-1">
                  <Info className="w-4 h-4 text-primary-blue-light flex-shrink-0 mt-0.5" />
                  {selectedImage.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
