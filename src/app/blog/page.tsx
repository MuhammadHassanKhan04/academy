"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, User, ArrowRight, Tag, BookOpen } from "lucide-react";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tag: "AI & Tech" | "Coaching Tips" | "News";
  readTime: string;
  url: string;
}

const ARTICLES_LIST: Article[] = [
  {
    id: 1,
    title: "The Role of Agentic AI in Future Job Landscapes",
    excerpt: "Understand the shift from prompt engineering to building autonomous workflows with Crews and Graphs. Why early coding training matters.",
    date: "May 20, 2026",
    author: "Engr. Rayan Shah",
    tag: "AI & Tech",
    readTime: "5 min read",
    url: "#"
  },
  {
    id: 2,
    title: "5 Practical Tips to Clear Matric Board Maths Exams",
    excerpt: "Avoid rote memorization. Master algebra matrices, trigonometry theorems, and past-paper patterns using concept clarity maps.",
    date: "May 18, 2026",
    author: "Sir Ali Raza",
    tag: "Coaching Tips",
    readTime: "4 min read",
    url: "#"
  },
  {
    id: 3,
    title: "Why Grade 5 Students Should Learn Computational Logic",
    excerpt: "Teaching children variable scopes and condition nodes improves their cognitive capabilities and sets bases for future technical profiles.",
    date: "May 12, 2026",
    author: "Miss Sana Malik",
    tag: "AI & Tech",
    readTime: "6 min read",
    url: "#"
  },
  {
    id: 4,
    title: "THE STUDENT SPACE Expands Advanced Computing Lab",
    excerpt: "We have added 10 new high-speed workstations and deployed vector database templates for weekend student project defenses.",
    date: "May 08, 2026",
    author: "Administration Desk",
    tag: "News",
    readTime: "3 min read",
    url: "#"
  }
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<"all" | "AI & Tech" | "Coaching Tips" | "News">("all");

  const filteredArticles = ARTICLES_LIST.filter(article => {
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTag = selectedTag === "all" || article.tag === selectedTag;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="w-full flex flex-col gap-16 relative z-10 px-4 md:px-8 max-w-7xl mx-auto text-left">
      
      {/* 1. HEADER BANNER */}
      <section className="text-center pt-8 space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-black tracking-widest text-primary-blue-light dark:text-gold uppercase">LATEST ARTICLES</span>
        <h1 className="font-outfit font-extrabold text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
          Blog & <span className="text-gradient-blue dark:text-gradient-gold">News Updates</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Stay updated with trends in Generative AI, conceptual student metrics, and Johar campus announcements.
        </p>
      </section>

      {/* 2. SEARCH & FILTER ROW */}
      <section className="p-4 rounded-2xl glass-panel border border-blue-500/10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search article title or contents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-primary-blue-light"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full md:w-auto overflow-x-auto">
          {[
            { id: "all", label: "All News" },
            { id: "AI & Tech", label: "AI & Tech" },
            { id: "Coaching Tips", label: "Coaching Tips" },
            { id: "News", label: "Announcements" }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedTag(tag.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedTag === tag.id
                  ? "bg-primary-blue text-white dark:bg-gold dark:text-slate-900 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

      </section>

      {/* 3. ARTICLES CATALOG */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredArticles.map((article) => (
          <article 
            key={article.id}
            className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-[320px] hover:border-primary-blue/30 transition-colors shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <span className="text-[9px] uppercase font-bold text-primary-blue-light dark:text-gold bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/10">
                  {article.tag}
                </span>
                <span className="text-[10px] text-slate-400">{article.readTime}</span>
              </div>
              
              <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white leading-tight">
                {article.title}
              </h3>
              
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center text-[10px] text-slate-400">
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {article.author}</span>
              </div>

              <Link
                href={article.url}
                className="text-xs font-bold text-primary-blue-light dark:text-gold hover:underline inline-flex items-center gap-1"
              >
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </article>
        ))}
      </section>

      {/* No articles state */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-12 space-y-2">
          <p className="text-slate-400 text-sm">No articles found matching your criteria.</p>
          <button onClick={() => { setSearchQuery(""); setSelectedTag("all"); }} className="text-xs text-primary-blue-light hover:underline font-bold cursor-pointer">Reset Filters</button>
        </div>
      )}

    </div>
  );
}
