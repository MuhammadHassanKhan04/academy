import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatbotWidget from "@/components/ChatbotWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE STUDENT SPACE | School Coaching & Advanced AI Courses",
  description: "THE STUDENT SPACE is Karachi's premium institute for conceptual school coaching (Grades 5-10) and advanced tech programs like Agentic AI, Generative AI, Web & App Development, and Digital Marketing.",
  keywords: ["coaching classes Karachi", "AI institute Karachi", "Agentic AI course", "Generative AI training", "THE STUDENT SPACE Gulistan-e-Johar", "coding for kids", "web development course Karachi"],
  authors: [{ name: "THE STUDENT SPACE" }],
  robots: "index, follow",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-slate-900 text-white transition-colors duration-300">
        
        {/* Core background enhancements */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-40" />
          <ParticlesBackground />
        </div>

        {/* Global interactive UI overlays */}
        <Navbar />

        {/* Page content */}
        <main className="flex-grow pt-24 pb-12 relative z-10 flex flex-col">
          {children}
        </main>

        <Footer />
        
        {/* Floating buttons */}
        <WhatsAppButton />
        <ChatbotWidget />
      </body>
    </html>
  );
}
