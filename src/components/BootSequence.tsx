"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLogs = [
  "Initializing Systems...",
  "Loading Intelligence Layer...",
  "Activating Engineering Core...",
  "Connecting Innovation Network...",
  "Launching ECHO SOLVERS..."
];

// Decryption animation effect for a premium, futuristic terminal feel
function DecryptText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*{}[];:?";
    let iterations = 0;

    timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (index < iterations) {
                return text[index];
              }
              if (char === " ") return " ";
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iterations >= text.length) {
          clearInterval(interval);
        }
        iterations += 1;
      }, 25);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayText}</span>;
}

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isBooting, setIsBooting] = useState(true);

  // Sequence the loading logs
  useEffect(() => {
    if (currentLineIndex < bootLogs.length - 1) {
      const timer = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
      }, 1000 + Math.random() * 500); // 1 to 1.5 seconds per system log step
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        setIsBooting(false);
        setTimeout(onComplete, 1000); // Smooth buffer for exit animation
      }, 1500);
      return () => clearTimeout(finishTimer);
    }
  }, [currentLineIndex, onComplete]);

  // Sync progress bar closely with log updates
  useEffect(() => {
    const totalSteps = bootLogs.length;
    const targetProgress = ((currentLineIndex + 1) / totalSteps) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= targetProgress) {
          clearInterval(interval);
          return targetProgress;
        }
        return prev + 1;
      });
    }, 15);

    return () => clearInterval(interval);
  }, [currentLineIndex]);

  return (
    <AnimatePresence>
      {isBooting && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#030303] font-mono text-white scanlines-overlay select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: "brightness(2) blur(8px)",
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Cyber HUD Grid Background */}
          <div className="absolute inset-0 hud-grid opacity-10 pointer-events-none" />
          
          {/* Sweeping Laser Scanner */}
          <div className="laser-scanner opacity-40" />

          {/* Central Loading Box */}
          <div className="relative z-20 flex flex-col items-center w-full max-w-xl px-8 py-10 border border-cyan-500/20 bg-black/90 backdrop-blur-md rounded-lg box-glow-cyan cyber-flicker">
            
            {/* Pulsing ECHO SOLVERS Logo */}
            <motion.div
              className="relative w-24 h-24 mb-8"
              animate={{ 
                scale: [1, 1.06, 1],
                filter: [
                  "drop-shadow(0 0 10px rgba(0, 243, 255, 0.2))",
                  "drop-shadow(0 0 25px rgba(0, 243, 255, 0.5))",
                  "drop-shadow(0 0 10px rgba(0, 243, 255, 0.2))"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://res.cloudinary.com/dfexum60l/image/upload/v1780322357/20-jukebox-bg-removed_wcarku.png"
                alt="ECHO SOLVERS Logo"
                className="w-full h-full object-contain filter brightness-125"
              />
            </motion.div>

            {/* Sub-Header with telemetry details */}
            <div className="w-full flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-6 text-[10px] text-cyan-400/60 uppercase tracking-widest">
              <span>System Initialization</span>
              <span>Secure Node: ECHO_CORE_V1.0</span>
            </div>

            {/* Sequence Logs Screen */}
            <div className="w-full min-h-[140px] flex flex-col justify-start items-start gap-3.5 pr-2 text-xs md:text-sm text-cyan-300">
              {bootLogs.slice(0, currentLineIndex + 1).map((log, idx) => {
                const isCurrent = idx === currentLineIndex;
                const isFinished = idx < currentLineIndex;
                
                return (
                  <div key={idx} className="flex items-center gap-3">
                    {isFinished ? (
                      <span className="text-[#39ff14] glow-green font-bold">✔</span>
                    ) : (
                      <span className="text-cyan-400 animate-pulse font-bold">▶</span>
                    )}
                    <span className={isFinished ? "text-white/60" : "text-cyan-400 font-bold"}>
                      {isCurrent ? (
                        <DecryptText text={log} />
                      ) : (
                        log
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Progress bar container */}
            <div className="w-full mt-8 pt-4 border-t border-cyan-500/10">
              <div className="flex justify-between text-[10px] tracking-wider uppercase text-cyan-400/70 mb-2.5">
                <span>Core Uplink Loading</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#080d16] overflow-hidden relative border border-cyan-500/25 rounded-full">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-[#00f3ff] shadow-[0_0_15px_#00f3ff]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

          </div>

          {/* Bottom telemetry overlay */}
          <div className="absolute bottom-6 font-mono text-[8px] md:text-[10px] text-cyan-500/40 tracking-[0.4em] uppercase text-center select-none pointer-events-none">
            ECHO SOLVERS INTELLIGENT SYSTEMS // ALL RIGHTS RESERVED 2026
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
