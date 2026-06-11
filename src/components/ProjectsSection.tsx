"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Play, Activity, Cpu, Shield, Zap, Terminal, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

// 19 Premium, Classified projects mapped with exact Cloudinary transparent PNGs
const projectsList = [
  { 
    id: "p1", 
    name: "Smart Dustbin", 
    type: "sensor", 
    desc: "Automated lid actuator and capacity diagnostics powered by edge ESP32 logic.", 
    tags: ["IoT", "Sensors", "Automation"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322388/3-jukebox-bg-removed_vzherc.png"
  },
  { 
    id: "p2", 
    name: "Smart Helmet", 
    type: "sensor", 
    desc: "High-precision GPS telemetry and real-time cellular accident detection.", 
    tags: ["AI Core", "GPS", "Safety"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322386/2-jukebox-bg-removed_enq9yf.png"
  },
  { 
    id: "p3", 
    name: "Fully Autonomous Car", 
    type: "car", 
    desc: "Bespoke vehicular computer vision model charting paths without human agency.", 
    tags: ["AI Vision", "Lidar", "Autonomy"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322384/19-jukebox-bg-removed_wkmydl.png"
  },
  { 
    id: "p4", 
    name: "ROS Orin", 
    type: "sensor", 
    desc: "High-throughput robotic middleware compiled for NVIDIA Jetson Orin boards.", 
    tags: ["NVIDIA Jetson", "ROS2", "Compute"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322382/18-jukebox-bg-removed_aae3q5.png"
  },
  { 
    id: "p5", 
    name: "Obstacle Avoidance Car", 
    type: "car", 
    desc: "Ultrasonic rangefinders combined with microsecond pathing overrides.", 
    tags: ["Arduino", "Kinematics", "Avoidance"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322381/17-jukebox-bg-removed_u3i4zo.png"
  },
  { 
    id: "p6", 
    name: "Robo Car", 
    type: "car", 
    desc: "Multi-terrain vehicle navigating challenging topologies autonomously.", 
    tags: ["Embedded C", "Motors", "Chassis"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322379/16-jukebox-bg-removed_m7upxm.png"
  },
  { 
    id: "p7", 
    name: "Fully RoboRace Car", 
    type: "car", 
    desc: "Track-optimized high-speed autonomous racer navigating complex chicanes.", 
    tags: ["Pathing", "Brushless", "Speed"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322378/15-jukebox-bg-removed_koa1p0.png"
  },
  { 
    id: "p8", 
    name: "JetRover", 
    type: "car", 
    desc: "Robotic rover running NVIDIA Jetson for complex edge analytics.", 
    tags: ["NVIDIA Jetson", "Rover", "AI Edge"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322376/14-jukebox-bg-removed_a69dow.png"
  },
  { 
    id: "p9", 
    name: "Roborace Car Without Modules", 
    type: "car", 
    desc: "Sleek aerodynamic base chassis running deep reinforcement learning pathing.", 
    tags: ["Aerodynamics", "Chassis", "RL Models"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322374/13-jukebox-bg-removed_ixwf5r.png"
  },
  { 
    id: "p10", 
    name: "Shinchan Sanitizer", 
    type: "sensor", 
    desc: "Autonomous non-contact hands-free sanitization node with interactive voice feedback.", 
    tags: ["Robotics", "Sensors", "Hygiene"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322372/12-jukebox-bg-removed_eox3hv.png"
  },
  { 
    id: "p11", 
    name: "Humanoid Robot", 
    type: "robot", 
    desc: "Bipedal skeletal frame utilizing 24 high-torque servos for natural gait synthesis.", 
    tags: ["Kinematics", "Servos", "Bipedal"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322371/11-jukebox-bg-removed_fgptjs.png"
  },
  { 
    id: "p12", 
    name: "Hexapod Robot", 
    type: "robot", 
    desc: "6-legged bio-inspired walker deploying dynamic tripodal walking gates.", 
    tags: ["Bio-Inspired", "IK Solvers", "Servo Grid"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322368/10-jukebox-bg-removed_yjkkr2.png"
  },
  { 
    id: "p13", 
    name: "Autonomous Robotic Arm", 
    type: "robot", 
    desc: "6-DOF manipulator featuring high-precision inverse kinematics solvers.", 
    tags: ["Manipulator", "Inverse Kinematics", "CNC"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322368/9-jukebox-bg-removed_v1mtiq.png"
  },
  { 
    id: "p14", 
    name: "LeeRobot", 
    type: "robot", 
    desc: "Companion social robot running open-source conversational AI stacks.", 
    tags: ["Hugging Face", "Conversational AI", "Edge"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322367/7-jukebox-bg-removed_iyavtm.png"
  },
  { 
    id: "p15", 
    name: "Dobot Robotic Arm", 
    type: "robot", 
    desc: "Industrial-grade desktop arm calibrated for microscopic assembly lines.", 
    tags: ["Industrial", "Assembly", "Accuracy"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322365/8-jukebox-bg-removed_i3qzyc.png"
  },
  { 
    id: "p16", 
    name: "Pluto Drone", 
    type: "drone", 
    desc: "DIY educational nano-quadcopter platform engineered by Drona Aviation.", 
    tags: ["Nano-Drone", "Embedded", "Hobbyist"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322364/6-jukebox-bg-removed_scfavk.png"
  },
  { 
    id: "p17", 
    name: "CoDrone", 
    type: "drone", 
    desc: "STEM-oriented programmable quadcopter integrating block-based and Python API scripts.", 
    tags: ["STEM", "Python API", "Autopilot"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322361/5-jukebox-bg-removed_apa9ed.png"
  },
  { 
    id: "p18", 
    name: "Tello Drone", 
    type: "drone", 
    desc: "Programmable mini-drone powered by Ryze Tech and DJI vision systems.", 
    tags: ["DJI Tech", "Vision Position", "Python"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322359/4-jukebox-bg-removed_jepdhb.png"
  },
  { 
    id: "p19", 
    name: "Unitree Go2", 
    type: "robot", 
    desc: "Elite quadruped AI robot dog featuring 4D LiDAR mapping and athletic gait synthetics.", 
    tags: ["Quadruped", "4D Lidar", "Unitree SDK"],
    image: "https://res.cloudinary.com/dfexum60l/image/upload/v1780322359/1-jukebox-bg-removed_xsijrx.png"
  }
];

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<typeof projectsList[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Carousel slider indices & directions
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

  // Mouse Reactive Parallax logic for the universe grid
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), { damping: 20, stiffness: 100 });
  const parallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), { damping: 20, stiffness: 100 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Switch project helpers
  const handleNextProject = () => {
    if (!activeProject) return;
    const currentIndex = projectsList.findIndex(p => p.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % projectsList.length;
    setSlideDirection("right");
    setActiveProject(projectsList[nextIndex]);
  };

  const handlePrevProject = () => {
    if (!activeProject) return;
    const currentIndex = projectsList.findIndex(p => p.id === activeProject.id);
    const prevIndex = (currentIndex - 1 + projectsList.length) % projectsList.length;
    setSlideDirection("left");
    setActiveProject(projectsList[prevIndex]);
  };

  const lastWheelTime = useRef(0);
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 250) return; // 250ms throttle to prevent scrolling past multiple cards rapidly
    
    if (Math.abs(e.deltaX) > 10 || Math.abs(e.deltaY) > 10) {
      lastWheelTime.current = now;
      if (e.deltaX > 10 || e.deltaY > 10) {
        handleNextProject();
      } else {
        handlePrevProject();
      }
    }
  };

  // Close diagnostic modal with ESC, handle Left/Right arrows, and toggle page body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      } else if (e.key === "ArrowRight") {
        handleNextProject();
      } else if (e.key === "ArrowLeft") {
        handlePrevProject();
      }
    };
    if (activeProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section 
      id="project-universe" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-20 w-full bg-[#030303] overflow-hidden min-h-screen flex flex-col justify-between"
    >
      {/* HUD aesthetics Background */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent z-10" />

      {/* Spotlights cursor tracker */}
      <div 
        className="absolute w-[600px] h-[600px] bg-cyan-500/[0.03] rounded-full blur-[100px] pointer-events-none transition-all duration-300 hidden md:block"
        style={{
          left: mousePos.x - 300,
          top: mousePos.y - 300,
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
        
        {/* Title Diagnostics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
            ▶ ROBOTICS_DEVELOPMENT_LAB // SEC_04
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-widest text-white uppercase">
            PROJECT UNIVERSE
          </h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-500/40" />
            <p className="text-cyan-400/70 text-xs md:text-sm font-mono uppercase tracking-[0.35em]">
              19 HIGH-TECH SYSTEMS FLOATING IN AN ACTIVE MATRIX
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-500/40" />
          </div>
        </motion.div>

        {/* Cinematic Floating Grid (Interactive holographic nodes) */}
        <motion.div 
          style={{ x: parallaxX, y: parallaxY }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 perspective-1000 mt-12 py-10"
        >
          {projectsList.map((project, idx) => (
            <FloatingNode 
              key={project.id} 
              project={project} 
              index={idx}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Holographic Diagnostic HUD Modal (Rendered at Body Root) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md scanlines-overlay animate-fadeIn"
          >
            {/* Click backdrop to exit/cancel */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveProject(null)} />
            
            {/* Main Outer Console Container */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="w-full max-w-5xl bg-black/95 border border-cyan-500/30 box-glow-cyan rounded-lg overflow-hidden relative z-[100000] p-5 md:p-7 flex flex-col gap-5 min-h-[600px] max-h-[95vh] sm:max-h-[90vh]"
            >
              {/* Scanline lasers */}
              <div className="laser-scanner opacity-20" />

              {/* HUD Header */}
              <div className="flex justify-between items-center border-b border-cyan-500/20 pb-3 relative z-50">
                <div>
                  <div className="text-[8px] font-mono text-cyan-400 uppercase tracking-[0.25em]">
                    ECHO SOLVERS // COGNITIVE SYSTEM REGISTRY
                  </div>
                  <h3 className="text-xs md:text-sm font-black font-display tracking-widest text-white uppercase mt-0.5">
                    SYSTEM_DIAGNOSTICS_PORTAL
                  </h3>
                </div>
                
                {/* Cyber Cancel Button */}
                <button 
                  onClick={() => setActiveProject(null)}
                  className="text-red-500 hover:text-red-400 hover:scale-105 transition-all text-[9px] font-mono tracking-widest bg-black px-3 py-1.5 border border-red-500/30 rounded-xs cursor-pointer shadow-md hover:border-red-400/60 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  ✕ CANCEL
                </button>
              </div>

              {/* Main content grid: Left 3D coverflow, Right specs */}
              <div className="flex flex-col lg:flex-row gap-5 items-stretch flex-1 min-h-0 overflow-y-auto lg:overflow-visible">
                
                {/* Left side: 3D Coverflow gallery */}
                <div 
                  className="flex-[1.2] flex flex-col justify-center items-center relative bg-[#080d16]/30 border border-cyan-500/10 rounded-md p-4 overflow-hidden min-h-[300px] lg:min-h-0"
                  onWheel={handleWheel}
                >
                  {/* Rotating grid coordinates backdrop */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
                    <div className="absolute w-[400px] h-[400px] rounded-full border border-cyan-500 animate-[spin_60s_linear_infinite]" />
                    <div className="absolute w-[300px] h-[300px] rounded-full border border-dashed border-cyan-500 animate-[spin_30s_linear_infinite_reverse]" />
                  </div>

                  {/* Instructions overlay */}
                  <div className="absolute top-3 left-4 font-mono text-[8px] text-cyan-400/40 uppercase tracking-widest pointer-events-none">
                    Swipe Cards or Scroll Wheel to Slide
                  </div>

                  {/* Draggable Coverflow Track */}
                  <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.5}
                    className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
                    style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
                    onDragEnd={(e, info) => {
                      const swipe = info.offset.x;
                      if (swipe < -50) {
                        handleNextProject();
                      } else if (swipe > 50) {
                        handlePrevProject();
                      }
                    }}
                  >
                    {projectsList.map((proj, idx) => {
                      const activeIndex = projectsList.findIndex(p => p.id === activeProject.id);
                      const diff = idx - activeIndex;
                      const isVisible = Math.abs(diff) <= 3;
                      
                      let xOffset = diff * 125;
                      if (diff > 0) xOffset += 35;
                      if (diff < 0) xOffset -= 35;
                      
                      const scale = diff === 0 ? 1.05 : 0.8;
                      const rotateY = diff === 0 ? 0 : diff < 0 ? 30 : -30;
                      const zIndex = 100 - Math.abs(diff);
                      const opacity = diff === 0 ? 1 : Math.max(0.1, 0.6 - Math.abs(diff) * 0.15);
                      const zDepth = diff === 0 ? 0 : -120 * Math.abs(diff);

                      return (
                        <motion.div
                          key={proj.id}
                          animate={{
                            x: xOffset,
                            scale: scale,
                            rotateY: rotateY,
                            z: zDepth,
                            opacity: isVisible ? opacity : 0,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 180,
                            damping: 24
                          }}
                          style={{
                            zIndex: zIndex,
                            position: "absolute",
                          }}
                          onClick={(e) => {
                            if (diff !== 0) {
                              e.stopPropagation();
                              setSlideDirection(diff > 0 ? "right" : "left");
                              setActiveProject(proj);
                            }
                          }}
                          className={`w-36 h-48 md:w-44 md:h-56 rounded-md border p-3 flex flex-col justify-between items-center bg-black/95 cursor-pointer select-none transition-all duration-300 ${
                            diff === 0 
                              ? "border-cyan-400 box-glow-cyan shadow-[0_0_15px_rgba(0,243,255,0.25)]" 
                              : "border-cyan-500/20 hover:border-cyan-400/40 bg-[#080d16]/30"
                          }`}
                        >
                          <div className="w-full flex justify-between items-center border-b border-cyan-500/10 pb-1.5 text-[8px] font-mono text-cyan-400/40 uppercase tracking-widest">
                            <span>Node_{(idx + 1).toString().padStart(2, '0')}</span>
                            <span className={`w-1 h-1 rounded-full ${diff === 0 ? "bg-cyan-400 animate-pulse" : "bg-cyan-500/30"}`} />
                          </div>

                          <div className="relative w-24 h-20 flex items-center justify-center my-1">
                            {diff === 0 && (
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-20 scale-75">
                                <div className="absolute w-[100px] h-[100px] rounded-full border border-dashed border-cyan-500 animate-[spin_30s_linear_infinite]" />
                                <div className="absolute w-[70px] h-[70px] rounded-full border border-cyan-500 animate-[spin_15s_linear_infinite_reverse]" />
                              </div>
                            )}
                            <img 
                              src={proj.image} 
                              alt={proj.name}
                              className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,243,255,0.2)] select-none"
                            />
                          </div>

                          <div className="text-center w-full">
                            <h4 className="text-[10px] md:text-xs font-black font-display tracking-wider text-white uppercase truncate">
                              {proj.name}
                            </h4>
                            <span className="text-[7px] text-cyan-400/60 font-mono tracking-widest uppercase">
                              {proj.type}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  {/* Navigation Chevrons */}
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePrevProject(); }}
                    className="absolute left-2.5 z-30 p-2 text-cyan-500 hover:text-cyan-300 hover:scale-110 cursor-pointer transition-all border border-cyan-500/10 hover:border-cyan-400/30 rounded-full bg-black/80 shadow-lg"
                    title="Previous (Left Arrow)"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    onClick={(e) => { e.stopPropagation(); handleNextProject(); }}
                    className="absolute right-2.5 z-30 p-2 text-cyan-500 hover:text-cyan-300 hover:scale-110 cursor-pointer transition-all border border-cyan-500/10 hover:border-cyan-400/30 rounded-full bg-black/80 shadow-lg"
                    title="Next (Right Arrow)"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Right side: Telemetry & Details pane */}
                <div className="flex-[0.8] flex flex-col justify-between text-left bg-black/60 border border-cyan-500/10 rounded-md p-5 relative">
                  <div>
                    <div className="flex items-center gap-2 border-b border-cyan-500/20 pb-2 mb-3 font-mono text-[8px] text-cyan-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] animate-ping" />
                      <span>UPLINK_STATUS: SECURE // SYSTEM: NOMINAL</span>
                    </div>

                    <div className="font-mono text-[8px] text-cyan-400/50 uppercase tracking-[0.2em] mb-1">
                      System Class: {activeProject.type.toUpperCase()}_NODE
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black font-display tracking-wider text-white uppercase">
                      {activeProject.name}
                    </h3>

                    <p className="text-white/70 font-body text-xs mt-2.5 leading-relaxed">
                      {activeProject.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {activeProject.tags.map((tag, j) => (
                        <span 
                          key={j} 
                          className="px-2 py-0.5 bg-cyan-950/20 border border-cyan-500/20 rounded-xs text-[8px] font-mono tracking-widest text-cyan-400"
                        >
                          [{tag}]
                        </span>
                      ))}
                    </div>

                    {/* Hardware Telemetry Parameters */}
                    <div className="grid grid-cols-3 gap-2 mt-5 font-mono text-[8px] text-cyan-300 bg-[#080d16]/50 p-3 border border-cyan-500/10 rounded-sm">
                      <div className="flex flex-col gap-0.5 border-r border-cyan-500/10 pr-1">
                        <span className="text-white/40 uppercase text-[7px]">TEMP_THERMAL</span>
                        <span className="text-[10px] font-bold font-sans">{(32.4 + (activeProject.id.charCodeAt(1) % 10)).toFixed(1)}°C</span>
                      </div>
                      <div className="flex flex-col gap-0.5 border-r border-cyan-500/10 px-1">
                        <span className="text-white/40 uppercase text-[7px]">VOLT_EFFICIENCY</span>
                        <span className="text-[10px] font-bold font-sans">{(5.2 + (activeProject.id.charCodeAt(1) % 5) * 1.1).toFixed(1)}V</span>
                      </div>
                      <div className="flex flex-col gap-0.5 pl-1">
                        <span className="text-white/40 uppercase text-[7px]">SIG_UPLINK</span>
                        <span className="text-[10px] font-bold font-sans">{92 + (activeProject.id.charCodeAt(1) % 8)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Primary CTA and Cancel Buttons */}
                  <div className="flex flex-col gap-2 mt-5">
                    <button
                      onClick={() => {
                        setActiveProject(null);
                        const el = document.getElementById("contact-channels");
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="group flex items-center justify-center gap-2.5 w-full py-3 bg-cyan-500 text-black font-display font-black text-xs tracking-[0.25em] uppercase hover:shadow-[0_0_20px_#00f3ff] transition-all duration-300 border border-cyan-400 rounded-sm cursor-pointer"
                    >
                      <Sparkles size={11} className="animate-spin" style={{ animationDuration: "6s" }} />
                      <span>Discuss Platform</span>
                    </button>

                    <button
                      onClick={() => setActiveProject(null)}
                      className="w-full py-2.5 bg-transparent text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 border border-white/5 hover:border-red-500/20 rounded-sm cursor-pointer font-mono text-[9px] tracking-widest uppercase"
                    >
                      ✕ CANCEL DIAGNOSTICS
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom part: Horizontal Gallery Thumbnail Strip */}
              <div className="border-t border-cyan-500/15 pt-3 relative z-50">
                <div className="flex justify-between items-center text-[8px] font-mono text-cyan-400/50 uppercase tracking-[0.25em] mb-2 px-1">
                  <span>▶ ACTIVE_SYSTEM_GALLERY // SCROLL STRIP</span>
                  <span>{(projectsList.findIndex(p => p.id === activeProject.id) + 1).toString().padStart(2, '0')} / {projectsList.length}</span>
                </div>
                
                <div 
                  className="flex gap-3 overflow-x-auto pb-2 pt-1 px-1 scroll-smooth"
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'rgba(0, 243, 255, 0.25) transparent',
                    msOverflowStyle: 'none'
                  }}
                >
                  {projectsList.map((proj, idx) => {
                    const isSelected = proj.id === activeProject.id;
                    const currentIndex = projectsList.findIndex(p => p.id === activeProject.id);

                    return (
                      <button
                        key={proj.id}
                        onClick={() => {
                          setSlideDirection(idx > currentIndex ? "right" : "left");
                          setActiveProject(proj);
                        }}
                        className={`flex-shrink-0 w-[72px] h-[52px] rounded-sm bg-black border flex items-center justify-center cursor-pointer transition-all duration-300 relative p-1.5 ${
                          isSelected 
                            ? "border-cyan-400 box-glow-cyan bg-cyan-500/10 scale-105" 
                            : "border-cyan-500/20 hover:border-cyan-400/40 bg-[#080d16]/30"
                        }`}
                        title={proj.name}
                      >
                        <img 
                          src={proj.image} 
                          alt={proj.name} 
                          className="w-full h-full object-contain filter saturate-[0.8] brightness-90 hover:brightness-100 transition-all"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 border border-cyan-400/40 rounded-xs pointer-events-none" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Floating Node Subcomponent ─── */
function FloatingNode({ project, index, onClick }: { project: typeof projectsList[0]; index: number; onClick: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const isDrone = project.type === "drone";
  const isCar = project.type === "car";
  const isRobot = project.type === "robot";

  const hoverDuration = 3 + (index % 3);
  const driftDuration = 4 + (index % 4);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { damping: 20, stiffness: 120 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { damping: 20, stiffness: 120 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mX = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const mY = (e.clientY - rect.top - rect.height / 2) / rect.height;
    x.set(mX);
    y.set(mY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative z-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
    >
      <motion.div
        animate={{
          y: isDrone ? [0, -12, 0] : isRobot ? [0, -5, 0] : [0, -4, 0],
          x: isCar ? [0, -5, 0] : [0, 0, 0]
        }}
        transition={{
          duration: isDrone ? hoverDuration : driftDuration,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={onClick}
        className="cyber-card p-5 rounded-lg border-cyan-500/15 cursor-pointer bg-black/85 flex flex-col justify-between aspect-square group relative select-none hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,243,255,0.15)] hover:bg-[#080d16]/40 select-none transition-all duration-300"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-cyan-400/60 shadow-[0_0_8px_#00f3ff] animate-[laser-sweep_3.5s_linear_infinite]" />
        </div>

        <div className="flex justify-between items-center border-b border-cyan-500/10 pb-2 mb-3 text-[8px] font-mono text-cyan-400/50 uppercase tracking-widest">
          <span>Node_{(index + 1) < 10 ? `0${index + 1}` : index + 1}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:bg-cyan-400 group-hover:animate-pulse" />
        </div>

        <div className="flex-1 flex flex-col justify-between items-center text-center px-2 py-2">
          <div className="relative w-28 h-20 flex items-center justify-center overflow-visible my-1 z-10">
            <motion.img 
              src={project.image} 
              alt={project.name}
              className="w-full h-full object-contain filter drop-shadow(0 4px 8px rgba(0, 243, 255, 0.25)) select-none group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <div>
            <h3 className="text-xs md:text-sm font-black font-display tracking-wider text-white uppercase group-hover:text-cyan-400 transition-colors leading-tight">
              {project.name}
            </h3>
            <p className="text-[8px] text-white/40 font-mono mt-1.5 uppercase tracking-widest">
              {isDrone ? "// AERIAL_GRID" : isCar ? "// AUTONOMY_GRID" : isRobot ? "// MECHANICAL_CORE" : "// INTEGRATION_NODE"}
            </p>
          </div>
        </div>

        <div className="w-full flex items-center justify-between border-t border-cyan-500/10 pt-2.5 mt-2 font-mono text-[8px] text-cyan-400/40">
          <span>TELEMETRY_LINK</span>
          <span className="group-hover:text-cyan-400 group-hover:glow-cyan font-bold transition-all uppercase tracking-wider">
            [ DIAGNOSE ]
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
