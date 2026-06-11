"use client";

import { motion } from "framer-motion";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative py-20 px-6 w-full bg-[#050505] overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.08] pointer-events-none" />
      
      {/* Neon glowing backdrops */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-400/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Diagnostics Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-left mb-6"
        >
          <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
            ▶ PHILOSOPHY_UPLINK // SEC_02
          </div>
        </motion.div>

        {/* Section Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black font-display tracking-tight text-white uppercase leading-tight mb-16"
        >
          WE DON'T SELL PRODUCTS.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-500 font-bold italic glow-cyan">
            WE SOLVE PROBLEMS.
          </span>
        </motion.h2>

        {/* Futuristic content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Bullet-proof statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 cyber-card p-8 rounded-lg bg-black/80 border-cyan-500/20"
          >
            <div className="font-mono text-[9px] text-cyan-400/50 uppercase tracking-widest mb-4">
              [ CORE_MISSION ]
            </div>
            <p className="text-xl md:text-2xl font-display text-white leading-relaxed font-semibold">
              ECHO SOLVERS exists for one reason: To transform challenges into opportunities through engineering, innovation, creativity, and technology.
            </p>
          </motion.div>

          {/* Right panel: Deep explanation details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-7 space-y-6 text-white/70 font-body text-base md:text-lg leading-relaxed tracking-wide"
          >
            <p>
              Every business, institution, and organization faces unique and highly complex obstacles. We believe standard out-of-the-box packages fall short when confronting bespoke challenges.
            </p>
            <p className="border-l-2 border-cyan-400/40 pl-6 text-white italic">
              "Our role is not to offer predefined products. Our role is to understand the challenge, analyze the situation, and engineer a solution tailored specifically for that problem."
            </p>
            <p>
              Whether the challenge involves operations, customer experiences, automation, digital transformation, intelligence systems, robotics, software, or something entirely new, our approach begins with deep, technical understanding before building.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
