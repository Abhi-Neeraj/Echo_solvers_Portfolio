"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Terminal, ShieldAlert, Sparkles, Building, Coffee, HardHat, Landmark, GraduationCap, Hospital, Store, HelpCircle } from "lucide-react";

const industries = [
  { id: "cafe", name: "Cafe", icon: Coffee },
  { id: "restaurant", name: "Restaurant", icon: Coffee },
  { id: "hotel", name: "Hotel", icon: Building },
  { id: "school", name: "School", icon: GraduationCap },
  { id: "college", name: "College", icon: Landmark },
  { id: "hospital", name: "Hospital", icon: Hospital },
  { id: "retail", name: "Retail", icon: Store },
  { id: "startup", name: "Startup", icon: Sparkles },
  { id: "industry", name: "Industry", icon: HardHat },
  { id: "office", name: "Office", icon: Building },
  { id: "other", name: "Other", icon: HelpCircle }
];

export default function IndustryExperience() {
  const [selected, setSelected] = useState<string | null>(null);
  const [customIndustry, setCustomIndustry] = useState("");

  return (
    <section id="industry-experience" className="relative py-20 px-6 w-full bg-[#050505] overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.08] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />

      {/* Decorative Glow */}
      <div className="absolute right-10 bottom-10 w-96 h-96 bg-cyan-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
            ▶ VERTICAL_DIAGNOSTICS // SEC_07
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase leading-tight">
            INDUSTRY EXPERIENCE
          </h2>
          <p className="text-cyan-400/60 font-mono tracking-[0.25em] text-xs md:text-sm mt-4">
            EVERY SECTOR OPERATES UNDER A UNIQUE EQUATION
          </p>
        </motion.div>

        {/* 2-Column Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Neon Industry Grid Buttons (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {industries.map((ind) => {
              const Icon = ind.icon;
              const isSelected = selected === ind.id;
              
              return (
                <motion.button
                  key={ind.id}
                  onClick={() => {
                    setSelected(ind.id);
                    if (ind.id !== "other") setCustomIndustry("");
                  }}
                  whileHover={{ scale: 1.025 }}
                  className={`flex flex-col items-center justify-center p-6 border rounded-xs font-display tracking-wider font-semibold uppercase text-xs transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-cyan-400 bg-cyan-500/10 text-cyan-300 shadow-[0_0_15px_rgba(0,243,255,0.15)] font-black"
                      : "border-cyan-500/15 bg-black/80 text-white/70 hover:border-cyan-400/40 hover:text-white"
                  }`}
                >
                  <Icon size={18} className={`mb-3 ${isSelected ? "text-cyan-300" : "text-cyan-500/50"}`} />
                  <span>{ind.name}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Intelligent Monitor Console Display (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-stretch">
            <div className="cyber-card p-6 md:p-8 rounded-lg bg-black/90 min-h-[300px] flex flex-col justify-between border-cyan-500/20 relative">
              {/* Scanline lasers */}
              <div className="laser-scanner opacity-25" />

              {/* Console Header */}
              <div className="flex items-center gap-2 border-b border-cyan-500/10 pb-3 mb-4">
                <Terminal size={13} className="text-cyan-400 animate-pulse" />
                <span className="font-mono text-[9px] text-cyan-400 tracking-widest font-black uppercase">
                  MONITOR_FEED: {selected ? selected.toUpperCase() : "STANDBY"}
                </span>
              </div>

              {/* Center Content Screen */}
              <div className="flex-1 flex flex-col justify-center items-center text-center font-mono py-6">
                <AnimatePresence mode="wait">
                  {selected ? (
                    <motion.div
                      key={selected}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4"
                    >
                      <div className="inline-block px-2.5 py-1 border border-cyan-400/40 text-cyan-400 text-[10px] tracking-widest uppercase">
                        [ DEDUCTION_LINK ]
                      </div>
                      
                      <p className="text-sm md:text-base text-white/90 font-sans leading-relaxed">
                        "Every challenge is unique. We begin by understanding your goals before recommending any approach."
                      </p>

                      {/* динамический инпут для "Other" */}
                      {selected === "other" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="pt-4 flex flex-col gap-2 text-left"
                        >
                          <span className="text-[8px] text-cyan-400/50 uppercase tracking-widest">Specify custom industry:</span>
                          <input 
                            type="text"
                            value={customIndustry}
                            onChange={(e) => setCustomIndustry(e.target.value)}
                            placeholder="Enter sector name (e.g. SpaceTech, BioTech)"
                            className="w-full bg-[#080d16] border border-cyan-500/30 px-3 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-cyan-400 font-mono tracking-widest uppercase rounded-xs"
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="standby"
                      className="text-white/30 text-xs flex flex-col items-center gap-3 uppercase tracking-[0.2em]"
                    >
                      <ShieldAlert size={20} className="text-cyan-500/20" />
                      <span>Select sector to compile diagnosis</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Console Footer */}
              <div className="border-t border-cyan-500/10 pt-3.5 mt-4 flex justify-between items-center text-[8px] text-cyan-500/40 font-mono">
                <div>FEED: STABLE</div>
                <div>SEC_LEVEL: 0x90A</div>
              </div>
            </div>

            {/* Quick transition submit CTA if industry is selected */}
            {selected && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => {
                  const el = document.getElementById("conversion");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                    const dropdown = document.getElementById("industry-select") as HTMLSelectElement;
                    if (dropdown) {
                      dropdown.value = selected === "other" ? "other" : selected;
                    }
                    const text = document.getElementById("challenge-desc") as HTMLTextAreaElement;
                    if (text) {
                      const indName = selected === "other" ? (customIndustry || "custom industry") : selected.toUpperCase();
                      text.value = `Operating in the ${indName} sector. We are facing a complex challenge and would like the ECHO SOLVERS engineering core to help us evaluate possible solutions...`;
                      text.focus();
                    }
                  }
                }}
                className="mt-4 py-3 border border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-black font-display font-black text-[10px] tracking-[0.25em] uppercase hover:shadow-[0_0_15px_#00f3ff] transition-all cursor-pointer rounded-xs"
              >
                Sync with discussion form
              </motion.button>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
