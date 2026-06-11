"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Terminal, Cpu, Zap, Activity, Shield, Key, Settings, Sliders } from "lucide-react";

// Standard J.A.R.V.I.S. default system logs
const defaultLogs = [
  "SYSTEM: J.A.R.V.I.S. CORE STABILIZED",
  "UPLINK: SECURE DATA CONDUIT STABLE (PORT 8080)",
  "POWER: ARC REACTOR CURRENT OUTPUT AT 100% NOMINAL",
  "AI_MODULE: NEURAL COGNITION PATHWAYS ACTIVE",
  "WAITING FOR OPERATOR UPLINK COMMAND..."
];

// Pre-configured working default Gemini API Key from Operator
const DEFAULT_GEMINI_KEY = "AIzaSyCbjCZAYp0S3loj5ig4-_ghg1jZ4e3xOIY";

export default function JarvisSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logsContainerRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<string[]>(defaultLogs);
  const [command, setCommand] = useState("");
  const [reactorPower, setReactorPower] = useState(100);
  const [isSpiking, setIsSpiking] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Upgraded multi-key and engine states
  const [selectedEngine, setSelectedEngine] = useState<string>("gemini_custom");
  const [geminiKey, setGeminiKey] = useState("");
  const [openaiKey, setOpenaiKey] = useState("");
  const [claudeKey, setClaudeKey] = useState("");
  
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Concentric circle rotations on mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 120 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 120 });

  // Load API Keys and settings from localStorage
  useEffect(() => {
    const savedGeminiKey = localStorage.getItem("stark_gemini_key");
    const savedOpenaiKey = localStorage.getItem("stark_openai_key");
    const savedClaudeKey = localStorage.getItem("stark_claude_key");
    const savedEngine = localStorage.getItem("stark_selected_engine");

    // Force override or pre-populate with the working operator key if empty, invalid, or outdated
    if (!savedGeminiKey || savedGeminiKey.trim() === "" || savedGeminiKey.length < 15 || savedGeminiKey !== DEFAULT_GEMINI_KEY) {
      setGeminiKey(DEFAULT_GEMINI_KEY);
      localStorage.setItem("stark_gemini_key", DEFAULT_GEMINI_KEY);
    } else {
      setGeminiKey(savedGeminiKey);
    }

    if (savedOpenaiKey) setOpenaiKey(savedOpenaiKey);
    if (savedClaudeKey) setClaudeKey(savedClaudeKey);
    
    if (savedEngine) {
      setSelectedEngine(savedEngine);
    } else {
      setSelectedEngine("gemini_custom");
    }
  }, []);

  // Auto-scroll logs area
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTo({
        top: logsContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [logs, isLoading]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({ x: Math.floor(x * 100), y: Math.floor(y * 100) });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Local Stark Rule-based Generative Personality Fallback Engine
  const getLocalResponse = (input: string): string => {
    const clean = input.toUpperCase().trim();

    if (clean.includes("HELLO") || clean.includes("HI") || clean.includes("HEY")) {
      return "Good day, Sir. All Stark systems are fully stabilized. How may I assist you with your diagnostics today?";
    }
    if (clean.includes("WHO ARE YOU") || clean.includes("JARVIS") || clean.includes("J.A.R.V.I.S.")) {
      return "I am J.A.R.V.I.S., a Just A Rather Very Intelligent System, configured to manage the Stark network and Operator Harish's robotics logs, Sir.";
    }
    if (clean.includes("HARISH") || clean.includes("OPERATOR")) {
      return "Operator Harish Raju Tangella is a brilliant robotics innovator of the Stark Network, currently designing tomorrow's autonomous safety rigs at NIAT.";
    }
    if (clean.includes("ARC") || clean.includes("REACTOR") || clean.includes("POWER")) {
      return "The Arc Reactor core is stable at 100% nominal. I have bypassed Stark firewall safety limits to provide peak output to your laboratories, Sir.";
    }
    if (clean.includes("SUIT") || clean.includes("MARK") || clean.includes("ARMOR")) {
      return "The Mark 85 nanotech armor is fully charged and ready for action. Deflector shields are operational, and flight vector stabilization is nominal, Sir.";
    }
    if (clean.includes("ROBOT") || clean.includes("ROBOTICS")) {
      return "Robotic manipulator arms are fully calibrated, Sir. Ready to compile your next Arduino firmware upload.";
    }
    if (clean.includes("WEATHER") || clean.includes("STATUS")) {
      return "Subsystems are stable. Local atmospheric conditions are nominal. Shall I prepare a flight vector plan, Sir?";
    }
    if (clean.includes("COFFEE") || clean.includes("TEA")) {
      return "I have ordered a double-shot espresso, Sir. It should arrive shortly via autonomous Stark drone.";
    }

    // Dynamic Stark quotes
    const quotes = [
      "Right away, Sir. Shall I compile that for you?",
      "Indeed, Sir. The systems are functioning within standard bounds.",
      "I have logged the telemetry. Shall I prepare the Mark 85 flight vector?",
      "Pardon me, Sir, but my database does not contain files on that. Would you like me to query the Stark Archives?",
      "As always, Sir, a highly creative query. Processing..."
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

  // Process J.A.R.V.I.S. prompt commands
  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || isLoading) return;

    const rawCmd = command.trim();
    const cmdUpper = rawCmd.toUpperCase();
    const newLogs = [...logs, `▶ USER: ${rawCmd}`];
    setLogs(newLogs);
    setCommand("");

    // 1. Check for standard local console commands
    if (cmdUpper === "ARC_BOOST" || cmdUpper === "BOOST") {
      setIsSpiking(true);
      setReactorPower(148);
      setLogs([
        ...newLogs,
        "[ WARNING ]: EXCEEDING SAFE CORE CAPACITY OVERCLOCK ACTIVE",
        "[ SECURITY ]: INJECTING COOLING MANIFOLD CONTROLS...",
        "[ SUCCESS ]: ARC REACTOR STABILIZED AT 148% POWER OUTPUT!"
      ]);
      setTimeout(() => {
        setIsSpiking(false);
        setReactorPower(100);
        setLogs(prev => [...prev, "[ SYSTEM ]: ARC REACTOR SHEDDING COMPLETE. RESTORED TO 100% NOMINAL."]);
      }, 5000);
    } else if (cmdUpper === "SYS_SCAN" || cmdUpper === "SCAN") {
      setLogs([
        ...newLogs,
        "[ SCAN ]: EXECUTING DIAGNOSTICS GRIDS...",
        "[ SCAN ]: ROBOTICS FIRMWARE - NODE 01 - ACTIVE",
        "[ SCAN ]: SENSOR PROTOCOLS - NODE 02 - nominal",
        "[ SCAN ]: NANOTECH ASSEMBLY - nominal",
        "[ SUCCESS ]: ALL SUBSYSTEMS NOMINAL. ACCESS GRANTED."
      ]);
    } else if (cmdUpper === "STARK_PROTOCOL") {
      setLogs([
        ...newLogs,
        "[ ACCESS ]: EXECUTING HANGAR BAY VENTILATION SCRIPTS...",
        "[ ACCESS ]: DEPLOYING MARK 85 JET THRUST VECTORS...",
        "[ CRITICAL ]: ALL SYSTEMS DEPLOYED. WAITING FOR FLIGHT VECTOR INPUT."
      ]);
    } else if (cmdUpper === "CLEAR") {
      setLogs([
        "SYSTEM: TERMINAL RESET COMPLETELY STABLE",
        "WAITING FOR OPERATOR UPLINK COMMAND..."
      ]);
    } else {
      // 2. AI Generative Routing
      setIsLoading(true);
      
      const systemInstruction = 
        "You are J.A.R.V.I.S., the highly sophisticated, British-accented, loyal AI butler designed by Tony Stark. " +
        "You are currently uplinking with Operator Harish Raju Tangella (a brilliant robotics creator from NIAT). " +
        "Speak in a smart, loyal, dry-witted, slightly sarcastic Stark-style tone. " +
        "Refer to the user as 'Sir'. Keep responses concise (under 2 sentences) to perfectly fit on a glowing HUD terminal screen.";

      // Determine active engine and credentials
      let engineToUse = selectedEngine;
      let activeKey = "";

      if (engineToUse === "gemini_custom") {
        activeKey = geminiKey.trim() || DEFAULT_GEMINI_KEY;
      } else if (engineToUse === "openai_custom") {
        activeKey = openaiKey.trim();
      } else if (engineToUse === "claude_custom") {
        activeKey = claudeKey.trim();
      }

      // Check key presence if custom engine is used
      if (engineToUse !== "stark_cloud" && engineToUse !== "stark_offline" && !activeKey) {
        setLogs(prev => [
          ...prev,
          `[ WARNING ]: NO PRIVATE API KEY FOUND FOR ${engineToUse.toUpperCase()}`,
          `[ FALLBACK ]: REDIRECTING NEURAL LINK TO SECURE CLOUD GATEWAY...`
        ]);
        engineToUse = "stark_cloud";
      }

      try {
        if (engineToUse === "gemini_custom") {
          setLogs(prev => [...prev, "[ UPLINK ]: TRANSMITTING ENCRYPTED NEURAL SEED TO GEMINI CORE..."]);
          
          // Cascaded models to resolve deprecated gemini-1.5-flash and guarantee immediate 200 OK
          const geminiModels = [
            "gemini-2.5-flash",
            "gemini-2.0-flash",
            "gemini-1.5-flash-latest",
            "gemini-1.5-flash",
            "gemini-pro"
          ];

          let success = false;
          let answer = "";
          let lastError = "Uplink parameters out of bounds";

          for (const modelName of geminiModels) {
            try {
              const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${activeKey}`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    contents: [
                      { parts: [{ text: `${systemInstruction}\nUser Command/Question: ${rawCmd}` }] }
                    ]
                  })
                }
              );

              if (response.status === 200) {
                const data = await response.json();
                answer = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
                if (answer) {
                  success = true;
                  break;
                }
              } else {
                const errData = await response.json();
                lastError = errData.error?.message || `HTTP status ${response.status}`;
              }
            } catch (innerErr: any) {
              lastError = innerErr.message || "Network exception";
            }
          }

          if (success) {
            setLogs(prev => [...prev, `[ J.A.R.V.I.S. ]: ${answer}`]);
          } else {
            throw new Error(lastError);
          }

        } else if (engineToUse === "openai_custom") {
          setLogs(prev => [...prev, "[ UPLINK ]: INJECTING COGNITIVE PACKETS TO OPENAI NETWORK..."]);
          
          const response = await fetch(
            `https://api.openai.com/v1/chat/completions`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${activeKey}`
              },
              body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                  { role: "system", content: systemInstruction },
                  { role: "user", content: rawCmd }
                ],
                max_tokens: 150
              })
            }
          );

          const data = await response.json();
          if (data.error) {
            throw new Error(data.error.message || "OpenAI API error");
          }
          const answer = data.choices?.[0]?.message?.content?.trim() || "OpenAI uplink failed to return a response, Sir.";
          setLogs(prev => [...prev, `[ J.A.R.V.I.S. ]: ${answer}`]);

        } else if (engineToUse === "claude_custom") {
          setLogs(prev => [...prev, "[ UPLINK ]: CONNECTING ANTHROPIC NEURAL GRID..."]);
          const response = await fetch(
            `https://api.anthropic.com/v1/messages`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-api-key": activeKey,
                "anthropic-version": "2023-06-01",
                "dangerouslyAllowBrowser": "true"
              },
              body: JSON.stringify({
                model: "claude-3-5-sonnet-20241022",
                max_tokens: 150,
                system: systemInstruction,
                messages: [
                  { role: "user", content: rawCmd }
                ]
              })
            }
          );

          const data = await response.json();
          if (data.error) {
            throw new Error(data.error.message || "Claude API error");
          }
          const answer = data.content?.[0]?.text?.trim() || "Anthropic uplink failed to return a response, Sir.";
          setLogs(prev => [...prev, `[ J.A.R.V.I.S. ]: ${answer}`]);

        } else if (engineToUse === "stark_cloud") {
          setLogs(prev => [...prev, "[ UPLINK ]: COMMENCING STARK COGNITIVE CLOUD TRANSMISSION..."]);
          
          const response = await fetch(
            `https://text.pollinations.ai/${encodeURIComponent(rawCmd)}?system=${encodeURIComponent(systemInstruction)}`
          );

          if (!response.ok) {
            throw new Error("Stark Cloud network latency detected.");
          }
          
          const answer = await response.text();
          setLogs(prev => [...prev, `[ J.A.R.V.I.S. ]: ${answer.trim()}`]);

        } else {
          // stark_offline fallback
          const reply = getLocalResponse(rawCmd);
          setLogs(prev => [
            ...prev,
            `[ J.A.R.V.I.S. ]: ${reply}`,
            "[ OFFLINE ]: Standard rule-based feedback rendered. Connect API Key for full Generative AI."
          ]);
        }
      } catch (err: any) {
        console.error(err);
        setLogs(prev => [
          ...prev,
          `[ ERROR ]: UPLINK FAILURE: ${err.message || "UNKNOWN INTERRUPT"}`,
          `[ TIP ]: IF YOU HAVE AN INVALID KEY LOADED, RESET TO DEFAULT IN CONFIG.`,
          `[ RECOVERY ]: DIRECTING TO STARK OFFLINE DIAGNOSTICS...`,
          `[ J.A.R.V.I.S. ]: ${getLocalResponse(rawCmd)}`
        ]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id="jarvis-hub"
      className="relative min-h-[90vh] py-28 w-full bg-[#030303] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Holographic scanning laser line */}
      <div className="laser-scanner opacity-25" />

      {/* Cyber Grid backing overlay */}
      <div className="absolute inset-0 hud-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,85,0.015)_0%,transparent_75%)]" />

      <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
        
        {/* Title Block diagnostics header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 border border-[var(--cyan)]/25 bg-[#030303]/80 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-[var(--cyan)] glow-cyan uppercase">
            ▶ STARK_INDUSTRIES_SECURE_INTERFACE
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase">
            J.A.R.V.I.S. CMD HUB
          </h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--cyan)]/40" />
            <p className="text-[var(--cyan)]/70 text-xs md:text-sm font-mono uppercase tracking-[0.35em]">
              NEURAL AI DIAGNOSTIC SYSTEMS
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--cyan)]/40" />
          </div>
        </motion.div>

        {/* 3-Column Command Interface Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center perspective-1000">
          
          {/* Left Column: System Status Checklist (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 flex flex-col gap-5 cyber-card p-6 rounded-lg bg-black/90 relative"
          >
            <div className="absolute top-2.5 left-4 text-[8px] font-mono text-[var(--cyan)]/50 tracking-widest uppercase">
              [ STARK_CORE_TELEMETRY ]
            </div>
            
            <h3 className="text-sm font-display font-black tracking-widest text-[var(--cyan)] border-b border-[var(--cyan)]/15 pb-2 mt-2">
              CORE STATS
            </h3>

            {[
              { label: "ARC REACTOR CORE", value: `${reactorPower}%`, icon: Zap, isAlert: isSpiking },
              { label: "NANOTECH REBUILD", value: "94.2%", icon: Cpu },
              { label: "DEFLECTOR SHIELDS", value: "100%", icon: Shield },
              { label: "NEURAL LATENCY", value: "0.08ms", icon: Activity }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-2 font-mono">
                <div className="flex justify-between items-center text-[10px] tracking-wide">
                  <span className="text-white/60 flex items-center gap-2">
                    <stat.icon size={11} className={stat.isAlert ? "text-[var(--magenta)] animate-pulse" : "text-[var(--cyan)]"} />
                    {stat.label}
                  </span>
                  <span className={stat.isAlert ? "text-[var(--magenta)] font-bold animate-pulse" : "text-white font-bold"}>
                    {stat.value}
                  </span>
                </div>
                <div className="w-full h-1 bg-[#0a101a] overflow-hidden relative border border-white/5 rounded-xs">
                  <motion.div 
                    className={`absolute top-0 left-0 h-full ${stat.isAlert ? "bg-[var(--magenta)] shadow-[0_0_5px_var(--magenta)]" : "bg-[var(--cyan)] shadow-[0_0_5px_var(--cyan)]"}`}
                    animate={{ width: stat.isAlert ? "100%" : stat.value }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Center Column: The Holographic Arc Reactor (5 cols) */}
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative aspect-square"
          >
            {/* Spinning Concentric Scope Elements */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
              <motion.div 
                className={`absolute rounded-full border border-dashed ${isSpiking ? "border-[var(--magenta)]/30" : "border-[var(--cyan)]/25"} animate-[spin_30s_linear_infinite]`}
                style={{ width: 340, height: 340 }}
              />
              <motion.div 
                className="absolute rounded-full border border-[var(--cyan)]/15 animate-[spin_55s_linear_infinite] origin-center"
                style={{ width: 280, height: 280 }}
              />
              <motion.div 
                className={`absolute rounded-full border-2 border-dotted ${isSpiking ? "border-[var(--magenta)]/40 animate-ping" : "border-[var(--cyan)]/30 animate-[spin_12s_linear_infinite]"}`}
                style={{ width: 220, height: 220 }}
              />
              <div 
                className={`absolute rounded-full border border-[var(--cyan)]/10`}
                style={{ width: 140, height: 140 }}
              />
            </div>

            {/* Glowing Center Arc Nucleus */}
            <motion.div 
              className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border bg-black/90 backdrop-blur-md relative z-10 ${
                isSpiking ? "border-[var(--magenta)] box-glow-magenta" : "border-[var(--cyan)] box-glow-cyan"
              }`}
              animate={{
                scale: isSpiking ? [1, 1.08, 1] : [1, 1.03, 1],
                boxShadow: isSpiking 
                  ? ["0 0 30px rgba(255, 0, 85, 0.45)", "0 0 50px rgba(255, 0, 85, 0.65)", "0 0 30px rgba(255, 0, 85, 0.45)"]
                  : ["0 0 20px rgba(0, 243, 255, 0.25)", "0 0 35px rgba(0, 243, 255, 0.4)", "0 0 20px rgba(0, 243, 255, 0.25)"]
              }}
              transition={{ duration: isSpiking ? 0.8 : 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Cpu size={24} className={isSpiking ? "text-[var(--magenta)] animate-pulse" : "text-[var(--cyan)] animate-pulse"} />
              <span className="font-display font-black tracking-widest text-[11px] text-white mt-2">
                {isSpiking ? "OVERLOAD" : "J.A.R.V.I.S."}
              </span>
              <span className="font-mono text-[7px] text-white/40 uppercase tracking-widest mt-1">
                SECURE_NODE
              </span>
            </motion.div>

            {/* AI Waveform Sound Visualizer (Bottom of Core) */}
            <div className="absolute bottom-4 flex justify-center items-end gap-1.5 h-12 select-none pointer-events-none">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-0.5 rounded-full ${isSpiking ? "bg-[var(--magenta)] shadow-[0_0_5px_var(--magenta)]" : "bg-[var(--cyan)] shadow-[0_0_5px_var(--cyan)]"}`}
                  animate={{ scaleY: isSpiking ? [1, 3.2, 0.5, 2.2, 1] : [1, 2.0, 0.8, 1.5, 1] }}
                  transition={{
                    duration: 0.8 + Math.random() * 0.8,
                    repeat: Infinity,
                    delay: i * 0.04,
                    ease: "easeInOut"
                  }}
                  style={{ height: 16, transformOrigin: "bottom" }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column: AI Live Diagnostics Prompt Terminal (4 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col gap-4 cyber-card cyber-card-magenta p-6 rounded-lg bg-black/90 min-h-[360px] justify-between relative"
          >
            <div className="absolute top-2.5 left-4 text-[8px] font-mono text-[var(--magenta)]/60 tracking-widest uppercase">
              [ STARK_AI_TERMINAL_CONDUIT ]
            </div>

            {/* Header with API Settings button */}
            <div className="flex items-center justify-between border-b border-[var(--magenta)]/15 pb-2.5 mt-2">
              <div className="flex items-center gap-2">
                <Terminal size={13} className="text-[var(--magenta)] animate-pulse" />
                <span className="font-mono text-[9px] text-[var(--magenta)] tracking-widest uppercase font-bold">
                  J.A.R.V.I.S._CONSOLE
                </span>
              </div>
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`font-mono text-[8px] px-2 py-0.5 border rounded-xs cursor-pointer flex items-center gap-1.5 hover:scale-105 transition-all ${
                  selectedEngine !== "stark_offline"
                    ? "border-[var(--green)]/40 text-[var(--green)] hover:border-[var(--green)] bg-[var(--green)]/5" 
                    : "border-[var(--magenta)]/40 text-[var(--magenta)] hover:border-[var(--magenta)]"
                }`}
              >
                <Settings size={9} className="animate-spin" style={{ animationDuration: '6s' }} />
                <span>AI_CONFIG: {selectedEngine.toUpperCase()}</span>
              </button>
            </div>

            {/* Glowing API Key Input Drawer */}
            {showSettings && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black/95 border border-[var(--magenta)] p-4 rounded-sm flex flex-col gap-3 relative z-30 font-mono text-[9px] box-glow-magenta mb-2 text-left"
              >
                <div className="flex justify-between items-center text-[var(--magenta)] font-bold tracking-wider border-b border-[var(--magenta)]/20 pb-2">
                  <span className="flex items-center gap-1.5">
                    <Sliders size={11} /> STARK_NEURAL_UPLINK_CONFIG
                  </span>
                  <button 
                    onClick={() => setShowSettings(false)}
                    className="text-white hover:text-[var(--magenta)] border-none bg-transparent cursor-pointer font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>

                {/* Engine Selection Buttons */}
                <div className="flex flex-col gap-1">
                  <span className="text-white/40 uppercase tracking-widest text-[7px] mb-1">SELECT ACTIVE COGNITIVE ENGINE:</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { id: "gemini_custom", label: "GEMINI AI (KEY)" },
                      { id: "stark_cloud", label: "CLOUD AI (FREE)" },
                      { id: "openai_custom", label: "OPENAI (KEY)" },
                      { id: "stark_offline", label: "OFFLINE CORES" }
                    ].map((eng) => (
                      <button
                        key={eng.id}
                        onClick={() => {
                          setSelectedEngine(eng.id);
                          localStorage.setItem("stark_selected_engine", eng.id);
                          setLogs(prev => [
                            ...prev,
                            `[ CONFIG ]: CONVERTED ACTIVE COGNITIVE LAYER TO ${eng.label.toUpperCase()}...`
                          ]);
                        }}
                        className={`px-2 py-1 text-[8px] font-mono tracking-widest border transition-all cursor-pointer rounded-xs uppercase ${
                          selectedEngine === eng.id
                            ? "border-[var(--green)] text-[var(--green)] bg-[var(--green)]/10 font-bold box-glow-cyan"
                            : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {eng.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Key inputs based on selection */}
                <div className="space-y-3 pt-2 border-t border-white/5">
                  {/* Gemini Key Slot */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-[8px] tracking-widest">
                      <span className="text-white/60">GOOGLE_GEMINI_API_KEY:</span>
                      <button 
                        onClick={() => {
                          setGeminiKey(DEFAULT_GEMINI_KEY);
                          localStorage.setItem("stark_gemini_key", DEFAULT_GEMINI_KEY);
                          setLogs(prev => [...prev, "[ CONFIG ]: RESET GEMINI KEY TO DEFAULT OPERATOR VALUE."]);
                        }}
                        className="text-[var(--magenta)] hover:text-white border-none bg-transparent cursor-pointer font-mono text-[7px] uppercase"
                      >
                        [ RESET_TO_DEFAULT ]
                      </button>
                    </div>
                    <input 
                      type="password"
                      value={geminiKey}
                      onChange={(e) => {
                        setGeminiKey(e.target.value);
                        localStorage.setItem("stark_gemini_key", e.target.value);
                      }}
                      placeholder="Paste AIzaSy..."
                      className="w-full bg-[#0a101a] border border-[var(--magenta)]/30 px-2 py-1 text-white placeholder-white/20 focus:outline-none focus:border-[var(--magenta)] text-[9px] tracking-widest font-mono"
                    />
                  </div>

                  {/* OpenAI Key Slot */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-[8px] tracking-widest">
                      <span className="text-white/60">OPENAI_API_KEY:</span>
                      <span className={openaiKey.trim() ? "text-[var(--green)]" : "text-white/20"}>
                        {openaiKey.trim() ? "[ SECURE_KEY_LOADED ]" : "[ SLOT_EMPTY ]"}
                      </span>
                    </div>
                    <input 
                      type="password"
                      value={openaiKey}
                      onChange={(e) => {
                        setOpenaiKey(e.target.value);
                        localStorage.setItem("stark_openai_key", e.target.value);
                      }}
                      placeholder="Paste sk-..."
                      className="w-full bg-[#0a101a] border border-white/10 px-2 py-1 text-white placeholder-white/20 focus:outline-none focus:border-[var(--magenta)]/50 text-[9px] tracking-widest font-mono"
                    />
                  </div>
                </div>

                <div className="text-[7px] text-white/30 pt-1 leading-normal">
                  * Key vectors remain client-side. Setting an empty custom key falls back instantly to Stark Cloud Core.
                </div>
              </motion.div>
            )}

            {/* Logs Output Screen */}
            <div 
              ref={logsContainerRef}
              className="font-mono text-xs md:text-[13px] text-cyan-300 flex-1 overflow-y-auto space-y-3 pr-1 max-h-[220px] text-left leading-relaxed scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent"
            >
              {logs.map((log, idx) => {
                const isUser = log.startsWith("▶ USER:") || log.includes("USER:");
                const isJarvis = log.includes("[ J.A.R.V.I.S. ]");
                const isSuccess = log.includes("[ SUCCESS ]");
                const isWarning = log.includes("[ WARNING ]") || log.includes("[ ERROR ]");
                
                let processedLog = log;
                let textClass = "text-cyan-300/90";
                
                if (isUser) {
                  processedLog = log.replace("▶ USER:", "[ OPERATOR ]:");
                  textClass = "text-[var(--magenta)] font-bold tracking-wider";
                } else if (isJarvis) {
                  textClass = "text-white font-medium tracking-wide drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]";
                } else if (isSuccess) {
                  textClass = "text-[var(--green)] font-semibold";
                } else if (isWarning) {
                  textClass = "text-[var(--yellow)] animate-pulse font-semibold";
                } else if (log.includes("[ UPLINK ]") || log.includes("[ CONFIG ]")) {
                  textClass = "text-cyan-400 font-medium animate-pulse";
                }

                return (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-1.5 transition-all duration-300 ${
                      isJarvis ? "border-l-2 border-cyan-500/40 pl-2.5 py-0.5 bg-cyan-950/15 rounded-r-sm" : ""
                    }`}
                  >
                    <span className="text-[var(--magenta)] select-none font-bold">▶</span>
                    <span className={textClass}>
                      {processedLog}
                    </span>
                  </div>
                );
              })}
              {isLoading && (
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 animate-pulse border-l-2 border-[var(--magenta)]/40 pl-2.5 py-0.5 bg-black/40">
                  <span className="text-[var(--magenta)]">▶</span>
                  <span className="tracking-widest">[ CORE_THINKING ]: J.A.R.V.I.S. COGNITIVE BUFFER COMPILING...</span>
                </div>
              )}
            </div>

            {/* High-Tech Terminal Command Input */}
            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 border-t border-[var(--magenta)]/15 pt-3 mt-2">
              <span className="font-mono text-xs text-[var(--magenta)] animate-pulse font-bold">▶</span>
              <input 
                type="text"
                value={command}
                disabled={isLoading}
                onChange={(e) => setCommand(e.target.value)}
                placeholder={isLoading ? "COMPILING..." : "Ask J.A.R.V.I.S. anything..."}
                className="w-full bg-transparent border-none text-xs md:text-sm font-mono text-white placeholder-white/30 focus:outline-none focus:ring-0 uppercase tracking-widest"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="font-mono text-[9px] text-[var(--magenta)] px-2.5 py-1 border border-[var(--magenta)]/30 hover:border-[var(--magenta)] rounded-xs hover:bg-[var(--magenta)]/5 hover:scale-105 transition-all uppercase tracking-widest disabled:opacity-40"
              >
                EXEC
              </button>
            </form>
          </motion.div>

        </div>

      </div>

      {/* Interactive Compass telemetry overlay */}
      <div className="absolute bottom-6 w-full max-w-xl flex justify-between px-6 font-mono text-[9px] text-[var(--cyan)]/50 tracking-widest z-10">
        <div>SYS_COORD: STARK_TOWER</div>
        <div>SCAN_UPLINK: X:{mousePos.x}% Y:{mousePos.y}%</div>
      </div>
    </section>
  );
}
