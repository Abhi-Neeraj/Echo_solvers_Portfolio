"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Send, Sparkles, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// Pre-defined conversational nodes
const QUICK_PROMPTS = [
  "What is the ECHO SOLVERS problem-solving philosophy?",
  "How do you approach custom robotics and intelligent hardware?",
  "We need to automate our operational workflows.",
  "Can you help us build custom AI models for our organization?"
];

export default function EchoAI() {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Operator uplink established. I am the ECHO AI Core. Describe the core challenge your organization is facing, and let's explore how our engineering core can solve it." }
  ]);
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages terminal
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isAnalyzing]);

  // Conversational response logic
  const handleMessageSubmit = (textToSend: string) => {
    if (!textToSend.trim() || isAnalyzing) return;

    const userMsg = textToSend.trim();
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setIsAnalyzing(true);

    // AI thinking buffer
    setTimeout(() => {
      let replyText = "";
      const query = userMsg.toLowerCase();

      if (query.includes("philosophy") || query.includes("what is") || query.includes("who are")) {
        replyText = "ECHO SOLVERS does not sell prepackaged items. We dissect each unique obstacle from first principles and engineer tailored software, automation, or physical systems. Your specific goal is our blueprint.";
      } else if (query.includes("robot") || query.includes("hardware") || query.includes("drone") || query.includes("orin")) {
        replyText = "Our engineering core has extensive expertise in embedded architecture, kinematic actuators, computer vision nodes, and ROS. However, the precise robot setup depends entirely on your operational goals. Let's discuss your physical environment.";
      } else if (query.includes("automate") || query.includes("workflow") || query.includes("operations")) {
        replyText = "Operational bottlenecks are exactly what we engineer solutions for. We integrate distributed sensors, cloud networks, and edge automation. Let's begin the conversation so we can map out your workflows.";
      } else if (query.includes("ai") || query.includes("model") || query.includes("intelligent")) {
        replyText = "We build custom edge neural networks, computer vision pathing, and telemetry analysis cores. Every deployment is tailored for high-precision local environments. The ECHO SOLVERS team would love to learn more about your data parameters.";
      } else {
        // Dynamic fallback that adheres to: "AI must never claim to provide final solutions. Instead, it should encourage discussions."
        replyText = `That sounds like an incredibly interesting engineering challenge. The ECHO SOLVERS team would love to learn more about the situation, explore potential approaches, and build a tailored solution. Let's start the conversation.`;
      }

      setMessages(prev => [...prev, { sender: "ai", text: replyText }]);
      setIsAnalyzing(false);
    }, 1500 + Math.random() * 800);
  };

  return (
    <section id="echo-ai-core" className="relative py-32 px-6 w-full bg-[#050505] overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.08] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      {/* Background Ambience Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: The Floating Holographic AI Core (5 columns) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative aspect-square">
          
          {/* Diagnostic Subtitle */}
          <div className="absolute top-0 font-mono text-[9px] text-cyan-400/40 tracking-[0.3em] uppercase">
            [ ACTIVE_COGNITIVE_LAYER ]
          </div>

          {/* Spinning concentric rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute rounded-full border border-dashed border-cyan-500/30"
              style={{ width: 320, height: 320 }}
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute rounded-full border border-cyan-400/20"
              style={{ width: 240, height: 240 }}
            />
            <motion.div 
              animate={{ rotate: 360, scale: [1, 1.05, 1] }}
              transition={{ rotate: { duration: 12, repeat: Infinity, ease: "linear" }, scale: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute rounded-full border-2 border-dotted border-cyan-400/40"
              style={{ width: 170, height: 170 }}
            />
          </div>

          {/* Floating Glowing Core Orb */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              boxShadow: [
                "0 0 30px rgba(0, 243, 255, 0.25)",
                "0 0 55px rgba(0, 243, 255, 0.45)",
                "0 0 30px rgba(0, 243, 255, 0.25)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-36 h-36 rounded-full bg-gradient-to-br from-[#061c2b] to-black border border-cyan-400 flex flex-col items-center justify-center relative z-10 box-glow-cyan"
          >
            <div className="w-[90%] h-[90%] rounded-full bg-black flex flex-col items-center justify-center border border-cyan-500/10 relative overflow-hidden">
              {/* Sweeping reticles */}
              <div className="absolute inset-0 border border-cyan-400/5 rounded-full animate-pulse" />
              <Cpu size={28} className="text-cyan-400 animate-pulse glow-cyan" />
              <span className="font-display font-black tracking-widest text-xs text-white mt-2">
                ECHO_AI
              </span>
              <span className="font-mono text-[7px] text-cyan-400/40 uppercase tracking-widest mt-1">
                COGNITIVE_CORE
              </span>
            </div>
          </motion.div>

          {/* Core Sound Wave visualizer elements */}
          <div className="absolute bottom-4 flex justify-center items-end gap-1 h-10 select-none pointer-events-none">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [1, 2.5, 0.8, 1.8, 1] }}
                transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
                className="w-0.5 h-6 bg-cyan-400/60 shadow-[0_0_4px_#00f3ff] origin-bottom"
              />
            ))}
          </div>

        </div>

        {/* Right Column: AI Live Diagnostics Terminal Console (7 columns) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col cyber-card p-6 rounded-lg bg-black/95 relative min-h-[460px] justify-between border-cyan-500/20"
        >
          {/* Console Header */}
          <div className="flex items-center justify-between border-b border-cyan-500/10 pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-cyan-400 animate-pulse" />
              <span className="font-mono text-[9px] text-cyan-400 tracking-widest font-black uppercase">
                INTELLIGENT_ROUTING_TERMINAL
              </span>
            </div>
            <div className="font-mono text-[8px] px-2 py-0.5 border border-cyan-500/35 rounded-xs text-cyan-400 uppercase tracking-widest">
              SSL_GATEWAY
            </div>
          </div>

          {/* Quick Prompts list (Visible when terminal has only AI welcome) */}
          {messages.length === 1 && (
            <div className="mb-4">
              <span className="font-mono text-[8px] text-white/30 uppercase tracking-wider block mb-2">Suggested Diagnostics:</span>
              <div className="flex flex-col gap-2">
                {QUICK_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleMessageSubmit(prompt)}
                    className="text-left font-mono text-[10px] md:text-xs text-cyan-400/80 hover:text-white px-3 py-2 border border-cyan-500/15 hover:border-cyan-400 hover:bg-cyan-500/[0.02] rounded-xs transition-all cursor-pointer truncate"
                  >
                    ▶ {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Logs Output Screen */}
          <div 
            ref={scrollRef}
            className="font-mono text-xs md:text-sm text-cyan-300 flex-1 overflow-y-auto space-y-4 pr-2 max-h-[260px] text-left leading-relaxed scrollbar-thin scrollbar-thumb-cyan-500/20"
          >
            {messages.map((msg, idx) => {
              const isUser = msg.sender === "user";
              return (
                <div 
                  key={idx} 
                  className={`flex items-start gap-3 transition-all duration-300 ${
                    !isUser ? "border-l-2 border-cyan-500/30 pl-3 py-0.5 bg-cyan-950/10 rounded-r-xs" : ""
                  }`}
                >
                  <span className={isUser ? "text-cyan-400 font-bold" : "text-white/40"}>
                    {isUser ? "[ CLIENT ]:" : "[ ECHO_AI ]:"}
                  </span>
                  <span className={isUser ? "text-white font-bold" : "text-cyan-300/90"}>
                    {msg.text}
                  </span>
                </div>
              );
            })}
            {isAnalyzing && (
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 animate-pulse border-l-2 border-cyan-500/30 pl-3 py-0.5 bg-cyan-950/5">
                <span className="text-cyan-400">▶</span>
                <span className="tracking-widest">[ CORE_COMPILING ]: COGNITIVE NET BUFFER RESOLVING...</span>
              </div>
            )}
          </div>

          {/* Form Secure Input */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleMessageSubmit(input);
            }} 
            className="flex items-center gap-3 border-t border-cyan-500/10 pt-4 mt-4"
          >
            <span className="font-mono text-xs text-cyan-400 font-bold">▶</span>
            <input 
              type="text"
              value={input}
              disabled={isAnalyzing}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isAnalyzing ? "RESOLVING PARAMS..." : "Describe your problem, bottleneck, or objective..."}
              className="w-full bg-transparent border-none text-xs md:text-sm font-mono text-white placeholder-white/30 focus:outline-none focus:ring-0 tracking-wider"
            />
            <button 
              type="submit" 
              disabled={isAnalyzing || !input.trim()}
              className="font-mono text-[9px] text-black px-4 py-2 border border-cyan-400 bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_10px_#00f3ff] rounded-xs transition-all uppercase tracking-widest disabled:opacity-30 cursor-pointer"
            >
              <Send size={10} />
            </button>
          </form>

          {/* AI core tip disclaimer */}
          <div className="mt-4 flex items-start gap-2 text-white/30 font-mono text-[8px] leading-normal border-t border-white/5 pt-2">
            <AlertCircle size={10} className="text-cyan-400/40 mt-0.5 shrink-0" />
            <span>
              Disclaimer: Echo AI maps complex challenge patterns. Final, deterministic systems require customized consultations with our engineering team. Share your parameters below.
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
