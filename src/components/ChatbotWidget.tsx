"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  { label: "AI & IT Courses", text: "What AI & IT courses do you offer?" },
  { label: "Coaching Classes", text: "Tell me about coaching classes for grades 5-10." },
  { label: "Fee & Discounts", text: "What is the fee structure and payment discount?" },
  { label: "Admissions Open?", text: "How can I register or apply for admission?" },
  { label: "Contact & Location", text: "Where is the institute located and how can I call?" },
];

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot conversation
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: "Hello! Welcome to THE STUDENT SPACE. How can I help you learn, grow, and succeed today?",
        timestamp: new Date(),
      },
    ]);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleBotResponse = (userInput: string) => {
    setIsTyping(true);
    
    // Simulate AI thinking time
    setTimeout(() => {
      let reply = "";
      const text = userInput.toLowerCase();

      if (text.includes("course") || text.includes("ai") || text.includes("it") || text.includes("subjects")) {
        reply = "We offer standard Coaching Classes (Grade 5 to 10) covering Maths, English, Science, Urdu, and Computer, as well as 9 Premium AI & IT Courses: Agentic AI (4 months), Generative AI (3 months), Web Development (6 months), App Development (6 months), Graphic Designing (3 months), Digital Marketing (3 months), YouTube Automation (2 months), Amazon FBA & E-commerce (4 months), and 3D Animation (5 months).";
      } else if (text.includes("coaching") || text.includes("grade") || text.includes("class")) {
        reply = "Our school coaching covers Grade 5, 6, 7, 8, 9, and 10 (both matric and Cambridge boards). The core subjects taught are Mathematics, English, Science, Urdu, and Computer Science. We focus on conceptual learning and digital proficiency.";
      } else if (text.includes("fee") || text.includes("discount") || text.includes("price") || text.includes("cost")) {
        reply = "Monthly tuition fees vary: Agentic AI & App Dev is Rs. 6000/mo, Generative AI & Web Dev is Rs. 5000/mo, Amazon FBA is Rs. 5500/mo, 3D Animation is Rs. 6500/mo, Graphic Designing is Rs. 4000/mo, Digital Marketing is Rs. 4500/mo, and YouTube Automation is Rs. 3500/mo. Plus, we offer an exclusive 25% DISCOUNT on one-time full payments!";
      } else if (text.includes("admissions") || text.includes("apply") || text.includes("register") || text.includes("enroll")) {
        reply = "Admissions are currently OPEN! You can apply online by visiting our dedicated Admissions page, filling out the enrollment form, and completing our online registration. Our admission desk will then contact you for document submission.";
      } else if (text.includes("contact") || text.includes("location") || text.includes("address") || text.includes("where") || text.includes("phone") || text.includes("number")) {
        reply = "You can call/WhatsApp us at 0322 1761566. Our campus is located at: W-003 Ground Floor, Haroon Royal City Phase 3, Block 17, Gulistan-e-Johar, Karachi, Pakistan. Come visit our state-of-the-art AI laboratories!";
      } else {
        reply = "Thank you for asking! At THE STUDENT SPACE, we aim to deliver world-class learning experiences under professional mentorship. You can reach out directly via call or WhatsApp at 0322 1761566 for immediate, customized assistance.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: reply,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    handleBotResponse(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {/* Chat Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-tr from-primary-blue to-primary-blue-light text-white shadow-[0_10px_30px_rgba(30,64,175,0.4)] border border-blue-400/20 cursor-pointer relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold border border-white dark:border-dark-bg rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold border border-white dark:border-dark-bg rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-18 right-0 w-[360px] sm:w-[400px] h-[520px] rounded-2xl overflow-hidden glass-panel flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-blue-500/20"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary-blue to-primary-blue-dark text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Bot className="w-5 h-5 text-gold" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-primary-blue rounded-full" />
                </div>
                <div>
                  <h4 className="font-outfit font-semibold text-sm flex items-center gap-1.5">
                    Student Support Assistant
                  </h4>
                  <span className="text-[11px] text-blue-200">Online | Ready to Help</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-dark-card/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className="flex gap-2 max-w-[85%]">
                    {msg.sender === "bot" && (
                      <div className="w-7 h-7 rounded-full bg-primary-blue/10 dark:bg-blue-900/30 flex items-center justify-center border border-primary-blue-light/20 flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-primary-blue-light" />
                      </div>
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-2xl text-sm ${
                          msg.sender === "user"
                            ? "bg-primary-blue text-white rounded-tr-none"
                            : "bg-white dark:bg-dark-card border border-blue-500/10 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 block mt-1 ml-1">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Bot typing simulation */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className="w-7 h-7 rounded-full bg-primary-blue/10 dark:bg-blue-900/30 flex items-center justify-center border border-primary-blue-light/20 flex-shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-primary-blue-light" />
                    </div>
                    <div className="bg-white dark:bg-dark-card border border-blue-500/10 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            {messages.length === 1 && !isTyping && (
              <div className="p-3 bg-white/50 dark:bg-dark-card/10 border-t border-blue-500/10">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 font-semibold">Suggested Questions</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.label}
                      onClick={() => handleSendMessage(prompt.text)}
                      className="text-[11px] px-2.5 py-1 rounded-full border border-blue-500/20 bg-primary-blue/5 hover:bg-primary-blue/10 text-primary-blue-light hover:text-primary-blue font-medium transition-all duration-200 cursor-pointer"
                    >
                      {prompt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-white dark:bg-dark-card border-t border-blue-500/10 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask space assistant..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-3.5 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-primary-blue transition-colors"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary-blue hover:bg-primary-blue-dark text-white cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
