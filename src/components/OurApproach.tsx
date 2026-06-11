"use client";

import { motion } from "framer-motion";

const steps = [
  {
    phase: "01",
    title: "Understand",
    sub: "We learn about the challenge",
    desc: "We dive deep into your environment, listening to your stakeholders, and mapping out the precise parameters of the problem. We start with absolute clarity."
  },
  {
    phase: "02",
    title: "Analyze",
    sub: "We study the situation deeply",
    desc: "Our engineers analyze data streams, stress-test current systems, and explore boundary limitations. We decipher not just what is broken, but why it limits your potential."
  },
  {
    phase: "03",
    title: "Design",
    sub: "We engineer the best possible approach",
    desc: "We formulate bespoke technical blueprints, architecting tailored software layers, robotic designs, or AI integration pipelines. We choose the optimal tools for the exact task."
  },
  {
    phase: "04",
    title: "Build",
    sub: "We transform ideas into reality",
    desc: "Our multidisciplinary engineering core compiles, builds, calibrates, and deploys. We forge custom codebases, intelligent systems, or automated systems that operate seamlessly."
  },
  {
    phase: "05",
    title: "Evolve",
    sub: "We continuously improve solutions",
    desc: "Technology is living. We monitor real-world telemetry, feedback loops, and performance cycles to continually refine, scale, and future-proof the solution."
  }
];

export default function OurApproach() {
  return (
    <section id="our-approach" className="relative py-20 px-6 w-full bg-[#030303] overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.06] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      {/* Decorative Blur Spheres */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title Diagnostics */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
            ▶ DEVELOPMENT_PIPELINE // SEC_03
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase">
            OUR APPROACH
          </h2>
          <p className="text-cyan-400/70 text-xs md:text-sm font-mono tracking-[0.3em] uppercase mt-4">
            FROM CLASSIFIED INPUT TO DEPLOYED SOLUTIONS
          </p>
        </motion.div>

        {/* Timeline Path */}
        <div className="relative mt-16 max-w-4xl mx-auto">
          
          {/* Vertical Connecting Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-cyan-500/30" />

          {/* Timeline Nodes */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              
              return (
                <div key={i} className="relative flex flex-col md:flex-row items-stretch md:justify-between w-full">
                  
                  {/* Left Side Container (Takes space on desktop) */}
                  <div className={`w-full md:w-[45%] flex items-center ${isEven ? "md:justify-end order-3 md:order-1" : "order-3 md:order-3 invisible md:block"}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="cyber-card p-6 md:p-8 rounded-lg bg-black/80 border-cyan-500/20 text-left w-full"
                      >
                        <div className="flex justify-between items-center border-b border-cyan-500/10 pb-3 mb-4 font-mono">
                          <span className="text-[10px] text-cyan-400/50 uppercase tracking-widest">[ Step_{step.phase} ]</span>
                          <span className="text-xs text-cyan-400 font-bold">{step.sub}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-3 tracking-wide">{step.title}</h3>
                        <p className="text-white/60 text-sm md:text-base leading-relaxed font-body">{step.desc}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Central Node Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-4 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 order-1 md:order-2 flex items-center justify-center">
                    <motion.div 
                      className="w-10 h-10 rounded-full border border-cyan-400 bg-[#030303] flex items-center justify-center font-mono text-xs font-black text-cyan-400 glow-cyan box-glow-cyan"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: [0.8, 1.1, 1], opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      whileHover={{ scale: 1.15 }}
                    >
                      {step.phase}
                    </motion.div>
                  </div>

                  {/* Right Side Container (Takes space on desktop) */}
                  <div className={`w-full md:w-[45%] pl-14 md:pl-0 flex items-center ${!isEven ? "md:justify-start order-3 md:order-3" : "order-3 md:order-1 invisible md:block"}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="cyber-card p-6 md:p-8 rounded-lg bg-black/80 border-cyan-500/20 text-left w-full"
                      >
                        <div className="flex justify-between items-center border-b border-cyan-500/10 pb-3 mb-4 font-mono">
                          <span className="text-[10px] text-cyan-400/50 uppercase tracking-widest">[ Step_{step.phase} ]</span>
                          <span className="text-xs text-cyan-400 font-bold">{step.sub}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-3 tracking-wide">{step.title}</h3>
                        <p className="text-white/60 text-sm md:text-base leading-relaxed font-body">{step.desc}</p>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
