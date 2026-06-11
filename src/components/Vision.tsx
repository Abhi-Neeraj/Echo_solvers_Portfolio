"use client";

import { motion } from "framer-motion";

const lines = [
  { text: "Technology changes.", color: "text-white/60" },
  { text: "Industries evolve.", color: "text-white/70" },
  { text: "Challenges grow.", color: "text-white/80" },
  { text: "The organizations that succeed are those willing to rethink, reinvent, and innovate.", color: "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200 font-bold glow-cyan" },
  { text: "ECHO SOLVERS exists to help make that future possible.", color: "text-white font-black uppercase tracking-wider" }
];

export default function Vision() {
  return (
    <section id="vision" className="relative py-20 px-6 w-full bg-[#050505] overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.05] pointer-events-none" />
      
      {/* Soft gradient blur details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-10 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase"
        >
          ▶ CORE_VISION // SEC_09
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase mb-16 leading-tight"
        >
          THE FUTURE BELONGS TO<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-500 font-bold italic glow-cyan">
            PROBLEM SOLVERS.
          </span>
        </motion.h2>

        {/* Typographic flow */}
        <div className="space-y-6 md:space-y-8 text-left md:text-center max-w-3xl mx-auto">
          {lines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`text-lg md:text-2xl font-display tracking-wide leading-relaxed ${line.color}`}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

      </div>
    </section>
  );
}
