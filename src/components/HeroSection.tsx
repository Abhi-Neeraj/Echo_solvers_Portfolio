"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Magnetic Button Wrapper to create a luxurious magnet hover sensation
function MagneticButton({ children, onClick, primary = true }: { children: React.ReactNode; onClick: () => void; primary?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseXPos = e.clientX - rect.left - rect.width / 2;
    const mouseYPos = e.clientY - rect.top - rect.height / 2;
    
    // Magnetic pull multiplier
    x.set(mouseXPos * 0.45);
    y.set(mouseYPos * 0.45);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: mouseX, y: mouseY }}
      className={`relative px-8 py-4 font-display font-bold text-xs md:text-sm tracking-[0.2em] uppercase rounded-sm border cursor-pointer transition-all duration-300 ${
        primary 
          ? "bg-cyan-500 border-cyan-400 text-black hover:shadow-[0_0_25px_rgba(0,243,255,0.65)]" 
          : "bg-transparent border-white/20 text-white hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(0,243,255,0.15)]"
      }`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Scroll helpers
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Particles & Grid Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Track mouse coordinates for reactive physics
    let localMouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };
    const handleMouseMove = (e: MouseEvent) => {
      localMouse.tx = e.clientX;
      localMouse.ty = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Set up 100 floating high-tech particles
    const particleCount = 100;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      pulse: number;
    }> = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.2,
      pulse: Math.random() * 0.02
    }));

    const draw = () => {
      // Clear with dark matte overlay
      ctx.fillStyle = "#030303";
      ctx.fillRect(0, 0, width, height);

      // Smooth mouse interpolation
      localMouse.x += (localMouse.tx - localMouse.x) * 0.08;
      localMouse.y += (localMouse.ty - localMouse.y) * 0.08;

      // ─── Drawing Cyber Grid ───
      ctx.strokeStyle = "rgba(0, 243, 255, 0.025)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      
      // Horizontal Lines
      for (let yPos = 0; yPos < height; yPos += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
        ctx.stroke();
      }
      // Vertical Lines
      for (let xPos = 0; xPos < width; xPos += gridSize) {
        ctx.beginPath();
        ctx.moveTo(xPos, 0);
        ctx.lineTo(xPos, height);
        ctx.stroke();
      }

      // ─── Draw Mouse spotlight radial glow ───
      const gradient = ctx.createRadialGradient(
        localMouse.x, localMouse.y, 10,
        localMouse.x, localMouse.y, 450
      );
      gradient.addColorStop(0, "rgba(0, 243, 255, 0.045)");
      gradient.addColorStop(0.5, "rgba(0, 243, 255, 0.01)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // ─── Draw and update reactive particles ───
      particles.forEach((p) => {
        // Move particle
        p.x += p.speedX;
        p.y += p.speedY;

        // Reactive pull from mouse
        const dx = localMouse.x - p.x;
        const dy = localMouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 200) {
          const force = (200 - dist) / 2000;
          p.x -= dx * force;
          p.y -= dy * force;
        }

        // Wrap around borders
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Render particle
        p.opacity += p.pulse;
        if (p.opacity > 0.8 || p.opacity < 0.1) p.pulse = -p.pulse;

        ctx.fillStyle = `rgba(0, 243, 255, ${Math.max(0.1, p.opacity)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Inter-particle line connections for close items
        particles.forEach((other) => {
          const oDist = Math.hypot(p.x - other.x, p.y - other.y);
          if (oDist < 90) {
            ctx.strokeStyle = `rgba(0, 243, 255, ${(1 - oDist/90) * 0.05})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="relative z-10 w-full min-h-screen bg-[#030303] flex items-center justify-center overflow-hidden py-24 md:py-32">
      {/* Immersive interactive Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Cybernetic HUD elements */}
      <div className="absolute top-8 left-8 hidden md:flex items-center gap-2 font-mono text-[9px] text-cyan-400/50 tracking-widest z-10">
        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
        <span>SECURE_UPLINK: ONLINE // BROADCASTING_CORE</span>
      </div>
      
      <div className="absolute top-8 right-8 hidden md:flex items-center gap-3 font-mono text-[9px] text-cyan-400/50 tracking-widest z-10">
        <span>SYS_STATUS: OPTIMAL</span>
        <span>LATENCY: 0.04MS</span>
      </div>

      {/* Center Cinematic Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        
        {/* Classy Cinematic Holographic Logo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-48 h-48 md:w-64 md:h-64 mb-12 flex items-center justify-center cursor-pointer select-none"
        >
          {/* Glowing background aura */}
          <div className="absolute inset-0 bg-cyan-500/10 rounded-full filter blur-[30px] animate-pulse" style={{ animationDuration: "3s" }} />

          {/* Outer Cyber Ring (SVG) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-15px] pointer-events-none opacity-45"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 6" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="12 4 4 4" />
            </svg>
          </motion.div>

          {/* Inner Cyber Ring (SVG) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-5px] pointer-events-none opacity-30"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 8" />
              <circle cx="50" cy="50" r="39" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 3" />
            </svg>
          </motion.div>

          {/* Glitchy scanner lines */}
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-full opacity-25">
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-cyan-400 shadow-[0_0_8px_#00f3ff] animate-[laser-sweep_4s_linear_infinite]" />
          </div>

          {/* Interactive Logo Image */}
          <div className="relative z-10 w-36 h-36 md:w-48 md:h-48">
            <img
              src="https://res.cloudinary.com/dfexum60l/image/upload/v1780322357/20-jukebox-bg-removed_wcarku.png"
              alt="ECHO SOLVERS Logo"
              className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(0,243,255,0.55)] brightness-110 hover:scale-105 hover:rotate-6 transition-all duration-500"
            />
          </div>
        </motion.div>

        {/* Brand Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-6 text-[10px] md:text-xs font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase"
        >
          ▶ INTELLIGENT SYSTEMS GROUP
        </motion.div>

        {/* Primary Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-white uppercase leading-[1.05]"
        >
          YOU BRING THE PROBLEM.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-500 glow-cyan font-bold italic">
            WE ENGINEER THE SOLUTION.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 text-sm md:text-lg text-white/70 max-w-2xl font-body tracking-wider leading-relaxed"
        >
          Technology is not the goal. <span className="text-cyan-400">Solving real-world challenges is.</span><br />
          We help businesses, startups, institutions, and organizations transform complex problems into intelligent solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-6 items-center justify-center w-full"
        >
          <MagneticButton onClick={() => scrollToSection("contact-channels")} primary={true}>
            <span>Discuss Your Challenge</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
          
          <MagneticButton onClick={() => scrollToSection("project-universe")} primary={false}>
            <Globe size={14} className="animate-spin text-cyan-400" style={{ animationDuration: "12s" }} />
            <span>Explore Our Work</span>
          </MagneticButton>
        </motion.div>

      </div>

      {/* Decorative vertical coordinates overlay */}
      <div className="absolute bottom-8 left-8 hidden md:block font-mono text-[8px] text-white/20 tracking-widest z-10 leading-normal">
        <div>LAT_REF: 42° 36' N</div>
        <div>LON_REF: 71° 05' W</div>
      </div>
      
      {/* Dynamic bottom scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 font-mono text-[9px] text-cyan-400/40 z-10">
        <span>SCROLL DOWN FOR TELEMETRY</span>
        <motion.span 
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_rgba(0,243,255,0.8)]"
        />
      </div>
    </section>
  );
}
