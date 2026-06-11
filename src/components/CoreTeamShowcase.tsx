"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Staggered character decrypt animation for philosophy text
function PhilosophyText({ text, active }: { text: string; active: boolean }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!active) return;
    let timer: NodeJS.Timeout;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ/*+$#@%";
    let iterations = 0;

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
    }, 20);

    return () => clearInterval(interval);
  }, [text, active]);

  return <span>{displayText}</span>;
}

export default function CoreTeamShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const [activePhilosophy, setActivePhilosophy] = useState(false);

  // Mouse Reactive Spotlight and Parallax Tilt using Framer Motion springs
  const mX = useMotionValue(0.5);
  const mY = useMotionValue(0.5);
  const tiltX = useSpring(useTransform(mY, [0, 1], [6, -6]), { damping: 25, stiffness: 120 });
  const tiltY = useSpring(useTransform(mX, [0, 1], [-6, 6]), { damping: 25, stiffness: 120 });
  
  // Spotlight absolute pixel offsets
  const spotX = useMotionValue(-1000);
  const spotY = useMotionValue(-1000);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!stickyRef.current) return;
    const rect = stickyRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;
    
    mX.set(xRatio);
    mY.set(yRatio);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mX.set(0.5);
    mY.set(0.5);
  };

  // GSAP ScrollTrigger masking orchestration
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const leftLetters = textRef.current?.querySelectorAll(".glow-letter-left");
    const rightLetters = textRef.current?.querySelectorAll(".glow-letter-right");
    const imageContainer = imgContainerRef.current;

    if (!section || !sticky || !leftLetters || !rightLetters || !imageContainer) return;

    // Timeline to tie CORE TEAM dissolve with scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0, // Instantly responsive scrub
        onUpdate: (self) => {
          // Trigger philosophy text decryption when halfway scrolled
          if (self.progress > 0.45) {
            setActivePhilosophy(true);
          } else {
            setActivePhilosophy(false);
          }
        }
      }
    });

    // 1. Left letters (CORE) slide left and fade out
    tl.to(leftLetters, {
      opacity: 0,
      x: -160,
      y: 40,
      scale: 0.85,
      stagger: {
        amount: 0.4,
        from: "end"
      },
      ease: "power1.inOut"
    }, 0);

    // 2. Right letters (TEAM) slide right and fade out
    tl.to(rightLetters, {
      opacity: 0,
      x: 160,
      y: 40,
      scale: 0.85,
      stagger: {
        amount: 0.4,
        from: "start"
      },
      ease: "power1.inOut"
    }, 0);

    // 3. Animate team image scaling and subtle depth shift forward
    tl.fromTo(imageContainer, 
      { scale: 0.9, filter: "brightness(0.7) contrast(1.1) drop-shadow(0 0 10px rgba(0,243,255,0.15))" },
      { scale: 1.05, filter: "brightness(1.15) contrast(1) drop-shadow(0 0 35px rgba(0,243,255,0.45))", ease: "power1.out" },
      0
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-[130vh] bg-[#030303] select-none"
    >
      {/* Sticky Cinematic Theater (Anchored in place while scrolling) */}
      <div 
        ref={stickyRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center"
      >
        
        {/* Background Cyber Grid & subtle ambient lights */}
        <div className="absolute inset-0 hud-grid opacity-[0.06] pointer-events-none z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.5)_20%,#030303_100%)] z-0" />

        {/* Dynamic Light Beam Following Spotlight */}
        <motion.div 
          className="absolute w-[500px] h-[500px] bg-cyan-500/[0.045] rounded-full blur-[110px] pointer-events-none z-[5]"
          style={{ left: useTransform(spotX, x => x - 250), top: useTransform(spotY, y => y - 250) }}
        />

        {/* GIANT TYPOGRAPHY EFFECT (Renders behind image - z-10) */}
        <div 
          ref={textRef}
          className="absolute inset-x-0 top-[24%] md:top-[19%] flex items-center justify-between px-[6vw] sm:px-[10vw] z-10 pointer-events-none select-none w-full"
        >
          {/* CORE WORD (LEFT) */}
          <div className="flex gap-1 md:gap-3 text-[9vw] font-black font-display tracking-widest uppercase">
            {"CORE".split("").map((letter, idx) => (
              <span 
                key={`core-${idx}`} 
                className="glow-letter glow-letter-left font-sans"
                style={{
                  color: "rgba(0, 243, 255, 0.22)", // Enhanced fill visibility
                  textShadow: "0 0 40px rgba(0, 243, 255, 0.65)",
                  WebkitTextStroke: "1.5px rgba(0, 243, 255, 0.95)"
                }}
              >
                {letter}
              </span>
            ))}
          </div>

          {/* TEAM WORD (RIGHT) */}
          <div className="flex gap-1 md:gap-3 text-[9vw] font-black font-display tracking-widest uppercase">
            {"TEAM".split("").map((letter, idx) => (
              <span 
                key={`team-${idx}`} 
                className="glow-letter glow-letter-right font-sans"
                style={{
                  color: "rgba(0, 243, 255, 0.22)", // Enhanced fill visibility
                  textShadow: "0 0 40px rgba(0, 243, 255, 0.65)",
                  WebkitTextStroke: "1.5px rgba(0, 243, 255, 0.95)"
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Dynamic Parallax Image Container (z-20 Stacked Context) */}
        <motion.div 
          ref={imgContainerRef}
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
          className="relative z-20 w-full max-w-4xl px-8 flex items-center justify-center pointer-events-none"
        >
          {/* Subtle glowing shadow rings behind team PNG */}
          <div className="absolute w-[320px] md:w-[480px] h-[100px] bg-cyan-500/10 rounded-full blur-[70px] bottom-0 z-0 pointer-events-none animate-pulse" />

          {/* Interactive Scanning Laser Sweep Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none select-none rounded-lg overflow-hidden opacity-60">
            <div className="laser-scanner opacity-40 shadow-[0_0_15px_rgba(0,243,255,0.7)]" style={{ animationDuration: "5s" }} />
          </div>

          <img 
            src="https://res.cloudinary.com/dfexum60l/image/upload/v1780920599/image-Photoroom_1_hekpb8.png" 
            alt="ECHO SOLVERS Core Engineering Team"
            className="relative z-10 w-full max-w-[70vw] sm:max-w-[50vw] md:max-w-[45vw] object-contain drop-shadow-[0_0_20px_rgba(0,243,255,0.2)] filter saturate-[0.95]"
          />
        </motion.div>

        {/* Front overlay grid details */}
        <div className="absolute inset-x-8 top-1/4 hidden xl:flex justify-between items-center font-mono text-[9px] text-cyan-400/40 tracking-[0.25em] z-30 pointer-events-none">
          <div>NODE_SYS: DIAGNOSING_INDIVIDUAL_VECTORS</div>
          <div>TEAM_INDEX: SECURE_CORE_0x89</div>
        </div>

        {/* TEAM PHILOSOPHY TEXT (Renders bottom of screen - z-30) */}
        <div className="absolute bottom-16 md:bottom-20 z-30 w-full max-w-3xl px-6 text-center">
          <div className="font-mono text-[8px] md:text-[10px] text-cyan-400/50 tracking-[0.3em] uppercase mb-4">
            ▶ MISSION_CORE_STATEMENT
          </div>
          
          <h4 className="text-sm md:text-lg text-white/80 font-display font-semibold tracking-wide leading-relaxed uppercase min-h-[40px]">
            {activePhilosophy ? (
              <PhilosophyText 
                text="The minds behind ECHO SOLVERS share one mission: Transforming challenges into intelligent solutions through creativity, engineering and innovation."
                active={activePhilosophy}
              />
            ) : (
              <span className="opacity-0">Standby...</span>
            )}
          </h4>
        </div>

      </div>
    </section>
  );
}
