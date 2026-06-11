"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function CinematicSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001
  });

  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.97, 1, 1.03]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);
  const y = useTransform(smoothProgress, [0, 0.5, 1], [15, 0, -15]);

  // Digital Cyber Rainfall Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const chars = "0101<>{}[]_+-*/#@$%!?SYS_INIT_ROBOT_NET_ESP32_AI";
    const charArr = chars.split("");
    const fontSize = 12;
    const columns = Math.floor(width / fontSize) + 1;
    const drops: number[] = Array.from({ length: columns }, () => Math.random() * -100);

    const draw = () => {
      // Semi-transparent overlay to create smooth trail fades
      ctx.fillStyle = "rgba(3, 3, 3, 0.08)";
      ctx.fillRect(0, 0, width, height);

      // Neon cyan/magenta coloring blend
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((y, i) => {
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        
        // Gradient color: mostly glowing cyan with hints of magenta at tops
        const rand = Math.random();
        if (rand > 0.96) {
          ctx.fillStyle = "#ff0055"; // magenta glitch
          ctx.shadowColor = "#ff0055";
        } else if (rand > 0.9) {
          ctx.fillStyle = "#ffffff"; // hot white flash
          ctx.shadowColor = "#ffffff";
        } else {
          ctx.fillStyle = "rgba(0, 243, 255, 0.85)"; // standard cyber cyan
          ctx.shadowColor = "#00f3ff";
        }
        ctx.shadowBlur = Math.random() * 4;

        ctx.fillText(text, x, y);

        // Reset drops when scrolling off screen
        if (y > height && Math.random() * 100 > 98) {
          drops[i] = 0;
        } else {
          drops[i] = y + fontSize;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[60vh] py-28 w-full bg-[#030303] flex items-center justify-center overflow-hidden"
    >
      {/* HTML5 Digital Rainfall Matrix canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-35" 
        style={{ filter: "blur(0.5px)" }}
      />
      
      {/* Soft background vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030303_90%)]" />

      {/* Technical Frame around the quote */}
      <motion.div 
        className="relative z-10 text-center max-w-5xl px-6 py-12 md:py-16 border border-[var(--cyan)]/25 bg-[#030303]/80 backdrop-blur-md rounded-lg box-glow-cyan"
        style={{ scale, opacity, y }}
      >
        {/* Tech Sub-Brackets */}
        <div className="absolute top-3 left-4 text-[9px] font-mono text-[var(--cyan)]/50 tracking-widest uppercase">
          [ UPLINK_QUOTE_CAPTURE // CODE_INDEX_7 ]
        </div>
        <div className="absolute top-3 right-4 text-[9px] font-mono text-[var(--cyan)]/50 tracking-widest uppercase">
          STATUS: SECURE_CORE
        </div>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.2] text-white">
          “Technology is not just what I build… <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cyan)] via-white to-[var(--magenta)] block mt-4 font-light italic glow-cyan">
            It’s who I am.”
          </span>
        </h2>

        <div className="mt-8 flex justify-center gap-6">
          <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--cyan)]/30" />
          <span className="font-mono text-[10px] text-[var(--cyan)] tracking-widest uppercase">HARISH RAJU TANGELLA</span>
          <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--cyan)]/30" />
        </div>
      </motion.div>
    </section>
  );
}
