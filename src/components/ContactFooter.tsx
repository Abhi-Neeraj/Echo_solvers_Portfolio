"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, PhoneCall, Sparkles, MessageSquare, Shield, Activity, Terminal } from "lucide-react";
import { useEffect, useState, useRef } from "react";

// Team member nodes specifications
const engineeringNodes = [
  { 
    id: "node_01",
    name: "Harish Raju", 
    role: "Lead Systems Architect",
    phone: "7981122907", 
    status: "ONLINE",
    temp: "37.5°C"
  },
  { 
    id: "node_02",
    name: "Viswa Teja", 
    role: "Core Robotics Engineer",
    phone: "8919529899", 
    status: "ONLINE",
    temp: "36.8°C"
  },
  { 
    id: "node_03",
    name: "Abhinav", 
    role: "AI Integration Lead",
    phone: "9281447729", 
    status: "ONLINE",
    temp: "38.2°C"
  },
  { 
    id: "node_04",
    name: "Vaibhava Raju", 
    role: "Edge Compute Specialist",
    phone: "7416373804", 
    status: "ONLINE",
    temp: "37.0°C"
  }
];

export default function ContactFooter() {
  const [showSticky, setShowSticky] = useState(false);

  // Scroll anchor handler pointing to contact section
  const scrollToContactChannels = () => {
    const el = document.getElementById("contact-channels");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Monitor scroll height to conditionally reveal the sticky floating button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer id="contact-channels" className="relative py-20 px-6 w-full bg-[#030303] overflow-hidden border-t border-cyan-500/10">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-[0.05] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/60 rounded-xs mb-8 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase"
        >
          ▶ SECURE_COMMS_CHANNELS // SEC_10
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black font-display tracking-widest text-white uppercase mb-16 leading-tight"
        >
          CONNECT WITH THE CORE ENGINEERING TEAM
        </motion.h2>

        {/* Primary Contact Node Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {engineeringNodes.map((node, index) => (
            <ContactNodeCard key={node.id} node={node} index={index} />
          ))}
        </div>

        {/* Secondary Contact: Email Gateway Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto mb-16"
        >
          <a
            href="mailto:echosolvers@gmail.com"
            className="cyber-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 rounded-sm bg-black/90 border-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)] group cursor-pointer transition-all duration-300 relative overflow-hidden"
          >
            <div className="laser-scanner opacity-10" />
            <div className="flex items-center gap-4 text-left">
              <div className="p-3.5 bg-cyan-950/20 border border-cyan-500/20 rounded-xs text-cyan-400 group-hover:scale-105 transition-transform">
                <Mail size={22} className="group-hover:animate-pulse" />
              </div>
              <div>
                <span className="font-display text-[9px] font-mono tracking-[0.2em] text-cyan-400/50 uppercase">▶ CENTRAL_EMAIL_GATEWAY</span>
                <h4 className="font-display text-sm md:text-base font-bold text-white uppercase tracking-wider mt-0.5">echosolvers@gmail.com</h4>
              </div>
            </div>
            <span className="font-mono text-[9px] text-cyan-400 group-hover:glow-cyan border border-cyan-500/20 px-3 py-1 bg-black rounded-xs transition-all">
              [ TRANSMIT MAIL ]
            </span>
          </a>
        </motion.div>

        {/* Logo and signature */}
        <div className="flex flex-col items-center gap-4 mt-10 pt-10 border-t border-cyan-500/10 font-mono text-[9px] text-cyan-500/40 tracking-widest uppercase">
          <img
            src="https://res.cloudinary.com/dfexum60l/image/upload/v1780322357/20-jukebox-bg-removed_wcarku.png"
            alt="ECHO SOLVERS Logo"
            className="w-10 h-10 object-contain filter brightness-90 opacity-60 mb-2"
          />
          <div>ECHO SOLVERS © 2026 // INTELLIGENT PROBLEM SOLVING</div>
          <div className="text-[8px] text-white/20">Designed for Ambitious Organizations</div>
        </div>

      </div>

      {/* Sticky Floating CTA Button (z-index 50 persistent bottom-right viewport) */}
      <AnimatePresence>
        {showSticky && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 40 }}
            onClick={scrollToContactChannels}
            className="fixed bottom-6 right-6 z-[50] flex items-center gap-3 px-6 py-4 bg-cyan-500 hover:bg-cyan-400 text-black border border-cyan-400 font-display font-black text-xs tracking-widest uppercase rounded-full shadow-[0_0_20px_rgba(0,243,255,0.4)] cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles size={13} className="animate-spin" style={{ animationDuration: "8s" }} />
            <span>Connect with Team</span>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

/* ─── Subcomponent: 3D Tilting Contact Card ─── */
function ContactNodeCard({ node, index }: { node: typeof engineeringNodes[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Parallax spring animations for mouse hover tilts
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 120 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 120 });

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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative z-10"
    >
      <div className="cyber-card p-5 rounded-lg border-cyan-500/15 bg-black/85 flex flex-col justify-between aspect-[4/3] group relative hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:bg-[#080d16]/30 transition-all duration-300">
        
        {/* Holographic scanner sweep lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-cyan-400/60 shadow-[0_0_8px_#00f3ff] animate-[laser-sweep_3.5s_linear_infinite]" />
        </div>

        {/* Card Header Telemetry */}
        <div className="flex justify-between items-center border-b border-cyan-500/10 pb-2 mb-3 font-mono text-[8px] text-cyan-400/50 uppercase tracking-widest">
          <span>{node.id.toUpperCase()} // SYS: NOMINAL</span>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 text-[7px]">{node.status}</span>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 flex flex-col justify-center text-left py-1">
          <h4 className="text-sm md:text-base font-black font-display tracking-widest text-white uppercase group-hover:text-cyan-400 transition-colors">
            {node.name}
          </h4>
          <p className="text-[9px] text-cyan-400/60 font-mono mt-0.5 uppercase tracking-widest leading-none">
            {node.role}
          </p>

          {/* Micro Telemetry values */}
          <div className="grid grid-cols-2 gap-2 mt-4 font-mono text-[7px] text-white/30 uppercase tracking-wider">
            <div>CORE_TEMP: <span className="text-white/60 font-sans">{node.temp}</span></div>
            <div>CONDUIT: <span className="text-white/60 font-sans">SECURE</span></div>
          </div>
        </div>

        {/* CTA Buttons in footer of card */}
        <div className="grid grid-cols-2 gap-3 border-t border-cyan-500/10 pt-3 mt-3 w-full relative z-30">
          
          {/* Direct Cellular Call */}
          <a
            href={`tel:+91${node.phone}`}
            className="flex items-center justify-center gap-1.5 py-2 border border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10 text-cyan-400 hover:text-white transition-all duration-300 font-mono text-[8px] tracking-widest uppercase rounded-xs cursor-pointer shadow-md"
          >
            <PhoneCall size={10} />
            <span>Call</span>
          </a>

          {/* WhatsApp Chat link */}
          <a
            href={`https://wa.me/91${node.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 border border-green-500/25 hover:border-green-400 hover:bg-green-500/10 text-green-400 hover:text-white transition-all duration-300 font-mono text-[8px] tracking-widest uppercase rounded-xs cursor-pointer shadow-md"
          >
            <MessageSquare size={10} />
            <span>WhatsApp</span>
          </a>

        </div>

      </div>
    </motion.div>
  );
}
