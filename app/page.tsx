"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialIcons from "@/components/SocialIcons";
import FloatingProjects from "@/components/FloatingProjects";
import AboutChat from "@/components/aboutChat";
import Contact from "@/components/Contact";
import { Toaster } from "sonner";

const roles = ["Full Stack", "Developer"];

export default function Home() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const textRef = useRef<HTMLHeadingElement>(null);
  const [textWidth, setTextWidth] = useState(0);

  useEffect(() => {
    if (textRef.current) {
      setTextWidth(textRef.current.getBoundingClientRect().width);
    }
  }, [text]);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 80 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <main className="min-h-screen bg-[#f0ebe0] overflow-x-hidden selection:bg-[#1a1a2e] selection:text-[#f0ebe0]">
      <Navbar />
      <SocialIcons />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-8 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start w-full max-w-[320px] sm:max-w-[450px] md:max-w-[600px] lg:max-w-[850px]"
        >
          {/* Label */}
          <span
            className="text-[24px] sm:text-[35px] uppercase font-medium text-[#9c8f7a]"
            style={{ fontFamily: "var(--font-smooch)" }}
          >
            I&apos;M RASHI AND I&apos;M A
          </span>

          {/* Typing Container */}
          <div className="relative h-[70px] sm:h-[100px] md:h-[130px] lg:h-[160px] flex items-center">
            <h1
              ref={textRef}
              className="text-[50px] sm:text-[70px] md:text-[110px] lg:text-[140px] font-serif italic leading-none text-[#1a1a2e] tracking-tight whitespace-nowrap"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              {text}
            </h1>
            {/* Dynamic Cursor */}
            <span
              className="absolute top-1/2 -translate-y-1/2 w-[2px] md:w-[3px] h-[45px] sm:h-[60px] md:h-[90px] lg:h-[110px] bg-[#1a1a2e]/40 animate-pulse"
              style={{ left: `${textWidth}px` }}
            />
          </div>

          {/* View Projects Button */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12 px-8 py-3 border border-[#1a1a2e]/40 text-[11px] uppercase tracking-[0.35em] font-sans text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-[#f0ebe0] transition-all duration-500"
          >
            View Projects
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#9c8f7a]">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] h-14 bg-[#1a1a2e]/10"
          />
        </motion.div>
      </section>

      {/* Floating Zero-Gravity Gallery */}
      <FloatingProjects />

      {/* About Section */}
      <section id="about" className="px-8 md:px-24 py-32 md:py-48 bg-[#f0ebe0] border-t border-[#1a1a2e]/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32">
          {/* Left Sticky Col */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-40 space-y-6">
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a2e] leading-tight">
                  Muhammed Rashid
                </h2>
                <p className="text-2xl md:text-3xl font-serif italic text-[#1a1a2e]/30">
                  the Developer.
                </p>
              </div>
              <AboutChat />
            </div>
          </div>

          {/* Right Content Col */}
          <div className="lg:col-span-7 space-y-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#1a1a2e] text-3xl md:text-4xl font-serif leading-[1.3] font-light"
            >
              Based in India, I specialize in backend architecture, microservices, and system scalability. I bridge the gap between complex engineering and elegant design.
            </motion.p>

            <div className="prose prose-xl font-sans text-[16px] text-[#9c8f7a] leading-relaxed space-y-8 max-w-none font-normal">
              <p>
                I believe that code should not only solve problems but also be a pleasure to maintain and evolve. My focus is on creating performance-first applications that can scale to meet the demands of modern users.
              </p>
              <p>
                With expertise in Next.js, Node.js, and complex backend systems like PostgreSQL and Redis, I focus on robust server-side logic and modular architectures.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="pt-20 grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-[#1a1a2e]/10">
              <div className="space-y-6">
                <p className="text-[10px] uppercase tracking-[0.4em] font-sans text-[#1a1a2e] font-bold">Core Stack</p>
                <ul className="text-lg font-serif space-y-3 italic text-[#1a1a2e]/70">
                  <li>Next.js / React</li>
                  <li>Node.js / TypeScript</li>
                  <li>PostgreSQL / Redis</li>
                  <li>AWS / Microservices</li>
                </ul>
              </div>
              <div className="space-y-6">
                <p className="text-[10px] uppercase tracking-[0.4em] font-sans text-[#1a1a2e] font-bold">Approach</p>
                <ul className="text-lg font-serif space-y-3 italic text-[#1a1a2e]/70">
                  <li>Clean Architecture</li>
                  <li>Performance First</li>
                  <li>Scalable Systems</li>
                  <li>User-Centric Logic</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />

      <Footer />
      <Toaster position="bottom-right" />
    </main>
  );
}