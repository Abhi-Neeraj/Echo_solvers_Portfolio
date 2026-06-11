"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const whyEchoPillars = [
  { name: "Creative Problem Solving", index: "PILLAR_01", desc: "Deconstructing complex bottlenecks from first principles to find unexpected pathways." },
  { name: "Engineering Excellence", index: "PILLAR_02", desc: "Compiling robust hardware kinematics, clean software layers, and edge computing loops." },
  { name: "Custom-Built Approaches", index: "PILLAR_03", desc: "Crafting bespoke designs tailored exactly to your challenge, bypassing templates." },
  { name: "Innovation Driven", index: "PILLAR_04", desc: "Integrating bleeding-edge automation architectures and advanced AI networks." },
  { name: "Future Focused", index: "PILLAR_05", desc: "Scaling systems designed for continuous evolution, longevity, and expansion." },
  { name: "Technology Agnostic", index: "PILLAR_06", desc: "Selecting the absolute best tech stacks, sensors, and languages for the specific task." }
];

export default function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  // Responsive constellation variables
  const [innerRadius, setInnerRadius] = useState(120);
  const [cardWidth, setCardWidth] = useState(224);
  const [coreSize, setCoreSize] = useState(176);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setInnerRadius(65);
        setCardWidth(150); 
        setCoreSize(96);   
      } else {
        setInnerRadius(130);
        setCardWidth(224); 
        setCoreSize(176);  
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Spring animations for 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { damping: 25, stiffness: 100 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { damping: 25, stiffness: 100 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = (e.clientX - rect.left - width / 2) / width;
    const y = (e.clientY - rect.top - height / 2) / height;
    
    mouseX.set(x);
    mouseY.set(y);
    setMouseOffset({ x: Math.floor(x * 100), y: Math.floor(y * 100) });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Center radius for the orbit path ring
  const orbitDiameter = (innerRadius + cardWidth / 2) * 2;

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id="why-echo"
      className="relative min-h-[90vh] w-full bg-[#030303] py-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* HUD Background aesthetics */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.02)_0%,transparent_75%)] z-0" />

      {/* Capabilities Title Diagnostics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-16 z-10"
      >
        <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/80 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
          ▶ ADAPTABILITY_DIAGNOSTICS // SEC_06
        </div>
        <h2 className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase leading-tight">
          DIFFERENT CHALLENGES REQUIRE<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-500 font-bold italic glow-cyan">
            DIFFERENT THINKING.
          </span>
        </h2>
        <p className="text-cyan-400 font-mono uppercase tracking-[0.25em] text-xs md:text-sm mt-6">
          OUR CORE PILLARS ARE BUILT FOR VERSATILITY, NOT TEMPLATES
        </p>
      </motion.div>

      {/* Main 3D Skill Constellation Canvas */}
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-4xl aspect-square md:aspect-video flex items-center justify-center perspective-1000 z-10"
      >
        
        {/* Constellation Radar Coordinates Overlay FRAME */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          {mounted && (
            <>
              <div 
                className="absolute rounded-full border-2 border-cyan-500/30 box-glow-cyan animate-[spin_65s_linear_infinite]"
                style={{ width: orbitDiameter, height: orbitDiameter }}
              />
              <div 
                className="absolute rounded-full border border-cyan-500/10"
                style={{ width: orbitDiameter - 16, height: orbitDiameter - 16 }}
              />
            </>
          )}
          <div className="absolute w-[300px] md:w-[580px] h-[300px] md:h-[580px] rounded-full border border-cyan-500/10 border-dashed animate-[spin_50s_linear_infinite]" />
          <div className="absolute w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full border border-cyan-400/10" />
        </div>

        {/* Central Core Adaptability Nucleus */}
        <motion.div 
          style={{ width: coreSize, height: coreSize }}
          className="absolute rounded-full bg-gradient-to-br from-[#061826] to-black flex items-center justify-center z-20 border border-cyan-500/30 box-glow-cyan"
          animate={{
            scale: [1, 1.04, 1],
            boxShadow: [
              "0 0 25px rgba(0, 243, 255, 0.15)",
              "0 0 40px rgba(0, 243, 255, 0.25)",
              "0 0 25px rgba(0, 243, 255, 0.15)",
            ]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-[88%] h-[88%] rounded-full bg-black flex flex-col items-center justify-center border border-cyan-500/15 relative overflow-hidden">
            <div className="absolute inset-0 border border-cyan-500/10 m-2 rounded-full animate-[spin_8s_linear_infinite]" />
            <div className="absolute w-full h-[1px] bg-cyan-500/15" />
            <div className="absolute h-full w-[1px] bg-cyan-500/15" />
            
            <span className="text-white/90 font-display font-black tracking-[0.25em] text-[9px] md:text-xs text-center uppercase relative z-10 leading-tight">
              ADAPTIVE<br/>
              <span className="text-cyan-400 glow-cyan font-bold">NUCLEUS</span>
            </span>
            <span className="text-[7px] md:text-[8px] font-mono text-cyan-400/50 tracking-wider mt-1 relative z-10">
              VERSATILE: 100%
            </span>
          </div>
        </motion.div>

        {/* Outer Orbiting Pillars Nodes (Legible,Connected, stable and horizontal!) */}
        {whyEchoPillars.map((pillar, index) => {
          const angle = (index / whyEchoPillars.length) * 360;
          
          return (
            <motion.div
              key={index}
              className="absolute top-1/2 left-1/2 z-10 h-12"
              initial={{ rotate: angle, opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              animate={{ rotate: angle + 360 }}
              transition={{
                rotate: { 
                  duration: 75, 
                  repeat: Infinity, 
                  ease: "linear",
                },
                opacity: { duration: 0.8, delay: index * 0.1 }
              }}
              style={{
                width: cardWidth,
                transformOrigin: `-${innerRadius}px 50%`,
                marginLeft: `${innerRadius}px`,
                marginTop: `-24px`,
              }}
            >
              {/* Spoke Line connecting core to node */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-cyan-500/50 via-cyan-500/10 to-cyan-500/70 -z-10"
                style={{
                  left: `-${innerRadius}px`,
                  width: `${innerRadius}px`,
                  boxShadow: "0 0 8px rgba(0, 243, 255, 0.4)",
                }}
              >
                {/* Micro telemetry pulse */}
                {mounted && (
                  <motion.div 
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]"
                    animate={{ left: ["0%", "100%"], opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>

              {/* Holographic Value Card */}
              <motion.div 
                className={`absolute inset-0 bg-[#030303]/95 border px-4 py-2.5 rounded-sm backdrop-blur-md flex items-center gap-3 hover:bg-black transition-all cursor-default ${
                  hoveredNode === pillar.index 
                    ? "border-cyan-400 box-glow-cyan text-cyan-400 scale-105" 
                    : "border-cyan-500/25 text-white/90"
                }`}
                initial={{ rotate: -angle }}
                animate={{ rotate: -(angle + 360) }}
                transition={{
                  rotate: { 
                    duration: 75, 
                    repeat: Infinity, 
                    ease: "linear",
                  }
                }}
                onMouseEnter={() => setHoveredNode(pillar.index)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${
                  hoveredNode === pillar.index 
                    ? "bg-cyan-400 shadow-[0_0_8px_#00f3ff]" 
                    : "bg-cyan-500 shadow-[0_0_5px_cyan] animate-pulse"
                }`} />
                <div className="flex flex-col text-left">
                  <span className="text-[7px] font-mono text-white/40 tracking-widest uppercase">
                    {pillar.index}
                  </span>
                  <span className="text-[10px] md:text-[12px] font-display font-bold whitespace-nowrap tracking-wide uppercase">
                    {pillar.name}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Constellation Live Diagnostic Telemetry Overlay (Bottom) */}
      <div className="absolute bottom-6 w-full max-w-xl flex justify-between px-6 font-mono text-[9px] text-cyan-500/40 tracking-widest z-10">
        <div>CONSTELLATION_SYS: ADAPTABILITY_MATRIX</div>
        <div>SCAN_DEVIATION: X:{mouseOffset.x}% Y:{mouseOffset.y}%</div>
      </div>
    </section>
  );
}
