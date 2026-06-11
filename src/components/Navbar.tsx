"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll height to add premium styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[50] w-full max-w-6xl px-4 md:px-8 transition-all duration-300`}
    >
      <div 
        className={`w-full flex items-center justify-between py-3.5 px-6 rounded-full border transition-all duration-300 ${
          scrolled 
            ? "bg-black/75 backdrop-blur-md border-cyan-500/20 box-glow-cyan" 
            : "bg-black/25 backdrop-blur-xs border-white/5"
        }`}
      >
        {/* Left Side: Brand Wordmark */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <img
            src="https://res.cloudinary.com/dfexum60l/image/upload/v1780322357/20-jukebox-bg-removed_wcarku.png"
            alt="ECHO SOLVERS"
            className="w-7 h-7 object-contain group-hover:rotate-12 transition-transform duration-300 filter brightness-110 drop-shadow-[0_0_8px_rgba(0,243,255,0.4)]"
          />
          <div className="flex flex-col text-left">
            <span className="font-display text-[11px] font-black tracking-[0.25em] text-white uppercase group-hover:text-cyan-400 transition-colors">
              ECHO SOLVERS
            </span>
            <span className="font-mono text-[7px] text-cyan-400/40 tracking-widest uppercase">
              // COGNITIVE_CORE
            </span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 font-mono text-[9px] tracking-widest uppercase text-white/50">
          <button 
            onClick={() => scrollToSection("who-we-are")}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Philosophy
          </button>
          <button 
            onClick={() => scrollToSection("our-approach")}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Approach
          </button>
          <button 
            onClick={() => scrollToSection("project-universe")}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Universe
          </button>
          <button 
            onClick={() => scrollToSection("why-echo")}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Why Echo
          </button>
        </nav>

        {/* Right Side: Quick Contact Action */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollToSection("contact-channels")}
            className="group relative flex items-center gap-2.5 px-4 py-2 border border-cyan-500/25 bg-black/60 text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(0,243,255,0.25)] rounded-full font-mono text-[9px] font-bold tracking-widest uppercase cursor-pointer transition-all duration-300"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-cyan-400" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500" />
            </span>
            <span>Discuss Project</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
