"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const storyText = [
  "I was never interested in ordinary things.",
  "While others saw basic machinery...",
  "I saw latent cybernetic intelligence.",
  "While others played games...",
  "I compiled complex automated architectures.",
  "From early robotic telemetry to AI-driven nodes,",
  "I forged projects resolving real-world problems.",
  "Every circuit board soldered,",
  "Every sensory receptor aligned,",
  "Every segment of code compiled...",
  "became part of my neural pathways."
];

// Context Decrypter for scrolling paragraphs
function StoryDecryptText({ text, active }: { text: string; active: boolean }) {
  const [displayText, setDisplayText] = useState(text);
  const [hasDecrypted, setHasDecrypted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const chars = "01/*&$#@%X";
    let iterations = 0;

    if (active) {
      setHasDecrypted(true);
      interval = setInterval(() => {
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
      }, 15); // speedy decryption
    } else {
      // Keep it clear and fully readable when inactive, so the story is always understandable!
      setDisplayText(text);
    }

    return () => clearInterval(interval);
  }, [text, active, hasDecrypted]);

  return (
    <span 
      className={`transition-all duration-700 ${
        active 
          ? "text-white glow-cyan font-bold scale-100" 
          : "text-white/20 font-light scale-95 blur-[1px]"
      }`}
    >
      {displayText}
    </span>
  );
}

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 30,
    restDelta: 0.001
  });

  // SVG drawing paths
  const pathLength = useTransform(smoothProgress, [0.1, 0.9], [0, 1]);

  // Translate vertical story list smoothly based on scroll progress to center active line
  const listY = useTransform(smoothProgress, [0, 1], ["30vh", "-115vh"]);

  // Track active paragraph index based on scroll value (synced precisely with viewport peaks)
  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      let closestIdx = 0;
      let minDiff = Infinity;
      for (let i = 0; i < storyText.length; i++) {
        const peak = i * (1 / (storyText.length + 1)) + 0.05;
        const diff = Math.abs(latest - peak);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = i;
        }
      }
      if (latest < 0.01) {
        setActiveIndex(-1);
      } else {
        setActiveIndex(closestIdx);
      }
    });
  }, [smoothProgress]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[145vh] w-full bg-[#030303] flex flex-col items-center justify-start py-32"
      id="story"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Holographic matrix background grids */}
        <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />
        
        {/* Interactive Neural Uplink SVG Diagram (Draws on Scroll) */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-0" 
          viewBox="0 0 1000 1000" 
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Central grid alignments */}
          <circle cx="500" cy="500" r="400" className="stroke-[var(--cyan)]/15 fill-none stroke-1" strokeDasharray="5,5" />
          <circle cx="500" cy="500" r="250" className="stroke-[var(--magenta)]/15 fill-none stroke-1" />
          
          {/* Interactive Tracing Laser Paths */}
          <motion.path 
            d="M 500 100 L 500 900 M 100 500 L 900 500 M 200 200 L 800 800 M 800 200 L 200 800"
            className="stroke-[var(--cyan)]/30 fill-none stroke-1"
            style={{ pathLength }}
          />

          {/* Core circuitry lines that connect nodes */}
          <motion.path
            d="M 300,500 L 400,500 L 450,450 L 550,450 L 600,500 L 700,500 M 500,300 L 500,400 L 450,450 M 500,700 L 500,600 L 550,550"
            className="stroke-[var(--magenta)] fill-none stroke-2 shadow-[0_0_10px_var(--magenta)]"
            style={{ pathLength }}
          />
          
          {/* Animated terminal points */}
          <circle cx="300" cy="500" r="4" fill="var(--cyan)" className="animate-pulse" />
          <circle cx="700" cy="500" r="4" fill="var(--magenta)" className="animate-pulse" />
          <circle cx="500" cy="300" r="4" fill="var(--cyan)" className="animate-pulse" />
          <circle cx="500" cy="700" r="4" fill="var(--magenta)" className="animate-pulse" />
        </svg>

        {/* Neural Uplink Status Overlay (Right Side) */}
        <div className="absolute right-8 top-1/4 hidden xl:block font-mono text-[9px] text-[var(--magenta)]/60 tracking-widest space-y-2 text-right">
          <div>NEURAL_PORT: ONLINE</div>
          <div>BANDWIDTH: 100GBPS</div>
          <div>UPLINK_INDEX: {activeIndex !== -1 ? `0${activeIndex + 1}` : "WAITING"}</div>
          <div className="w-24 h-1 bg-[#0a101a] border border-[var(--magenta)]/20 overflow-hidden relative ml-auto">
            <motion.div 
              className="absolute top-0 right-0 h-full bg-[var(--magenta)]"
              style={{ width: useTransform(smoothProgress, [0, 1], ["0%", "100%"]) }}
            />
          </div>
        </div>

        {/* Core Scrolling Text Canvas (Continuous flowing vertical telemetry timeline list) */}
        <div className="relative z-10 w-full max-w-5xl px-6 h-[70vh] overflow-hidden flex items-center justify-center">
          <motion.div 
            className="flex flex-col gap-16 md:gap-24 w-full text-center"
            style={{ y: listY }}
          >
            {storyText.map((text, i) => {
              const isCurrent = activeIndex === i;
              const isAdjacent = Math.abs(activeIndex - i) === 1;

              return (
                <div
                  key={i}
                  className={`w-full max-w-4xl px-4 mx-auto transition-all duration-700 select-none ${
                    isCurrent 
                      ? "opacity-100 scale-100 blur-0 font-bold" 
                      : isAdjacent 
                        ? "opacity-35 scale-95 blur-[1px] font-normal" 
                        : "opacity-[0.03] scale-90 blur-[3px] font-light"
                  }`}
                >
                  {/* Tech Bracket */}
                  <div className={`font-mono text-[9px] tracking-[0.3em] uppercase mb-3 transition-colors duration-500 ${
                    isCurrent ? "text-[var(--cyan)]" : "text-white/20"
                  }`}>
                    [ LINK_INDEX: // 0{i + 1} ]
                  </div>
                  
                  <h3 className="text-xl md:text-3xl lg:text-4xl font-display leading-tight tracking-wide">
                    <StoryDecryptText text={text} active={isCurrent} />
                  </h3>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
