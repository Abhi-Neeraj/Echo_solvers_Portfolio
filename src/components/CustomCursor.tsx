"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for outer ring
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsVisible(true);
    
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCoords({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Contextual cursor hints based on what we are hovering
      if (target.closest("button[type='submit']") || target.closest(".transmit-btn")) {
        setHoverState("TRANSMIT SIGNAL");
      } else if (target.closest(".social-github")) {
        setHoverState("UPLINK: GITHUB");
      } else if (target.closest(".social-linkedin")) {
        setHoverState("UPLINK: LINKEDIN");
      } else if (target.closest(".social-instagram")) {
        setHoverState("UPLINK: INSTAGRAM");
      } else if (target.closest(".social-email")) {
        setHoverState("UPLINK: EMAIL");
      } else if (target.closest("a[href^='#projects']") || target.closest(".projects-link")) {
        setHoverState("SYS_ACCESS: LAB");
      } else if (target.closest("a[href^='#story']")) {
        setHoverState("NEURAL_LINK: LOAD");
      } else if (target.closest("a[href^='#contact']")) {
        setHoverState("COMMS_LINK: ESTABLISH");
      } else if (
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("interactive")
      ) {
        setHoverState("INTERACT");
      } else {
        setHoverState(null);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] hidden lg:block">
      {/* Dynamic Context Telemetry Text */}
      <motion.div
        className="absolute font-mono text-[9px] text-[var(--cyan)] tracking-widest whitespace-nowrap bg-black/60 px-2 py-0.5 border border-[var(--cyan)]/10 backdrop-blur-xs flex items-center gap-2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          left: 24,
          top: 24,
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse" />
        <span>SYS_LOC: {coords.x}px , {coords.y}px</span>
        {hoverState && (
          <span className="text-[var(--magenta)] font-bold border-l border-[var(--cyan)]/20 pl-2">
            ▶ {hoverState}
          </span>
        )}
      </motion.div>

      {/* Target Reticle Crosshairs (Visible on Hover) */}
      {hoverState && (
        <motion.div
          className="absolute w-12 h-12 flex items-center justify-center"
          style={{
            x: cursorXSpring,
            y: cursorYSpring,
            left: -24,
            top: -24,
          }}
        >
          {/* Top-Left Bracket */}
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[var(--magenta)]" />
          {/* Top-Right Bracket */}
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[var(--magenta)]" />
          {/* Bottom-Left Bracket */}
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[var(--magenta)]" />
          {/* Bottom-Right Bracket */}
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[var(--magenta)]" />
        </motion.div>
      )}

      {/* Outer Springing Laser Circle */}
      <motion.div
        className="absolute w-8 h-8 rounded-full border border-[var(--cyan)]/40 flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          left: -16,
          top: -16,
        }}
        animate={{
          scale: hoverState ? 1.4 : 1,
          borderColor: hoverState ? "var(--magenta)" : "rgba(0, 243, 255, 0.4)",
          rotate: hoverState ? 45 : 0,
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.15 }}
      >
        {/* Core HUD notches */}
        <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--cyan)]/25 to-transparent" />
        <div className="absolute left-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[var(--cyan)]/25 to-transparent" />
      </motion.div>

      {/* Inner Pinpoint Laser Dot */}
      <div
        className="absolute w-1.5 h-1.5 rounded-full bg-[var(--cyan)] shadow-[0_0_8px_var(--cyan)]"
        style={{
          left: coords.x - 3,
          top: coords.y - 3,
        }}
      />
    </div>
  );
}
