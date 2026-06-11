"use client";

import { motion } from "framer-motion";
import { Send, Mail, Terminal, Phone, Building2 } from "lucide-react";
import { useState, useEffect } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    orgName: "",
    email: "",
    phone: "",
    industry: "",
    description: ""
  });

  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SECURE_COMMS: TERMINAL INITIALIZED",
    "UPLINK_STATUS: NOMINAL (PORT: 8080)",
    "WAITING_FOR_CLIENT_PARAMETERS..."
  ]);

  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmitPhase, setTransmitPhase] = useState("");
  const [transmitProgress, setTransmitProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync with active Auth state to prefill details
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setFormData(prev => ({
          ...prev,
          fullName: currentUser.displayName || prev.fullName || "SECURE CLIENT",
          email: currentUser.email || prev.email || "",
          phone: currentUser.phoneNumber || prev.phone || ""
        }));
        
        const clientName = currentUser.displayName || currentUser.phoneNumber || "SECURE CLIENT";
        setTerminalLogs(prev => {
          if (prev.some(l => l.includes("GATEWAY_UPLINK_SYNCED"))) return prev;
          return [...prev, `[ SUCCESS ]: GATEWAY_UPLINK_SYNCED // CLIENT: ${clientName.toUpperCase()}`];
        });
      } else {
        // Clear auth prefilled fields on signout
        setFormData(prev => ({
          ...prev,
          fullName: "",
          email: "",
          phone: ""
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  // Monitor form input states to print telemetry to log screen in real-time
  useEffect(() => {
    if (formData.fullName && terminalLogs.length === 3) {
      setTerminalLogs(prev => [...prev, `[ LOG ]: IDENTITY_RECORDED: ${formData.fullName.toUpperCase()}`]);
    }
  }, [formData.fullName, terminalLogs.length]);

  useEffect(() => {
    if (formData.email && !terminalLogs.some(l => l.includes("COMM_LINK_ESTABLISHED"))) {
      setTerminalLogs(prev => [...prev, `[ LOG ]: COMM_LINK_ESTABLISHED: ${formData.email.toUpperCase()}`]);
    }
  }, [formData.email]);

  useEffect(() => {
    if (formData.description) {
      const byteSize = formData.description.length * 2;
      setTerminalLogs(prev => {
        const filtered = prev.filter(l => !l.includes("PAYLOAD_WEIGHT"));
        return [...filtered, `[ LOG ]: PAYLOAD_WEIGHT: ${byteSize} BYTES_UNCRYPTED`];
      });
    }
  }, [formData.description]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isTransmitting) return;

    setIsTransmitting(true);
    setIsSuccess(false);
    setTransmitProgress(10);
    setTransmitPhase("ENCRYPTING CLIENT PAYLOAD...");
    setTerminalLogs(prev => [
      ...prev,
      "[ LOG ]: INITIALIZING SECURE UPLINK GATEWAY...",
      `[ LOG ]: ESTABLISHING DATABASE CONDUIT FOR ORG: ${formData.orgName.toUpperCase()}...`
    ]);

    try {
      // 1. Handshake Simulation
      await new Promise(resolve => setTimeout(resolve, 800));
      setTransmitProgress(35);
      setTransmitPhase("GENERATING SECURE LAYER PACKETS...");
      setTerminalLogs(prev => [
        ...prev, 
        "[ SUCCESS ]: DATABASE HANDSHAKE COMPLETED SECURELY",
        "[ LOG ]: PACKETIZING AND FRAGMENTING CLIENT BLUEPRINTS..."
      ]);

      // 2. Cloud Firestore Submission
      await new Promise(resolve => setTimeout(resolve, 800));
      setTransmitProgress(65);
      setTransmitPhase("STABILIZING UPLINK CONDUIT BEAM...");
      setTerminalLogs(prev => [...prev, "[ LOG ]: SECURING TUNNEL... TRANSMITTING SIGNAL FEED TO FIRESTORE..."]);

      const docRef = await addDoc(collection(db, "submissions"), {
        ...formData,
        createdAt: serverTimestamp()
      });

      // 3. Document Confirmation Success Sequence
      await new Promise(resolve => setTimeout(resolve, 800));
      setTransmitProgress(100);
      setTransmitPhase("TRANSMIT COMPLETED SECURELY! CONDUIT LOCKED.");
      setTerminalLogs(prev => [
        ...prev,
        `[ SUCCESS ]: TRANSMISSION SECURED TO CLOUD FIRESTORE`,
        `[ SUCCESS ]: NODE_RECORDED_ID: ${docRef.id.toUpperCase()}`,
        "[ SYS ]: INTEL UPLINK CONFIRMED. OPERATOR DISPATCHED."
      ]);
      setIsSuccess(true);
      
      // Clear form on success
      setFormData({
        fullName: "",
        orgName: "",
        email: "",
        phone: "",
        industry: "",
        description: ""
      });

    } catch (err: any) {
      console.error(err);
      setTransmitProgress(100);
      setTransmitPhase("TRANSMISSION ERROR!");
      setTerminalLogs(prev => [
        ...prev,
        `[ ERROR ]: UPLINK SYSTEM CRITICAL DEVIATION DETECTED`,
        `[ ERROR ]: FAULT_INFO: ${err?.message?.toUpperCase() || "CONNECTION FAILURE"}`
      ]);
      setIsSuccess(false);
    } finally {
      // Keep state open briefly for successful animation before reset
      setTimeout(() => {
        setIsTransmitting(false);
      }, 5000);
    }
  };

  return (
    <section 
      id="conversion" 
      className="relative min-h-[90vh] w-full bg-[#030303] flex flex-col items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* HUD Background grids */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none z-0" />

      {/* Background Holographic Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[600px] h-[600px] rounded-full border border-cyan-500/20 border-dashed"
        />
        <motion.div 
          animate={{ rotate: -360 }} 
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute w-[900px] h-[900px] rounded-full border border-cyan-500/10"
        />
      </div>

      {/* Section diagnostics header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-20 relative z-10"
      >
        <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-black/80 rounded-xs mb-4 text-[10px] font-mono tracking-[0.4em] text-cyan-400 glow-cyan uppercase">
          ▶ INTAKE_PORTAL // SEC_08
        </div>
        <h2 className="text-3xl md:text-5xl font-black font-display tracking-[0.2em] text-white uppercase mb-4">
          TELL US ABOUT YOUR CHALLENGE.
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-8 bg-cyan-500/30" />
          <p className="text-cyan-400/70 font-mono tracking-[0.2em] uppercase text-[10px] md:text-xs">
            THE BEST SOLUTIONS START WITH A CONVERSATION.
          </p>
          <div className="h-[1px] w-8 bg-cyan-500/30" />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl relative z-10 items-stretch">
        
        {/* Terminal Input secure card (7 columns) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 cyber-card p-6 md:p-8 rounded-lg bg-black/90 relative flex flex-col justify-between overflow-hidden"
        >
          {/* Sweeping laser scanner line */}
          <div className="laser-scanner opacity-40" />

          {/* Core HUD descriptions */}
          <div className="absolute top-3 left-4 text-[9px] font-mono text-cyan-400/50 tracking-widest uppercase">
            [ DATA_CONDUIT_INTAKE ]
          </div>
          <div className="absolute top-3 right-4 text-[9px] font-mono text-cyan-400/50">
            SECURITY_LEVEL: AES_256
          </div>

          <form className="space-y-6 flex flex-col mt-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  disabled={isTransmitting}
                  value={formData.fullName}
                  onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                  className="w-full bg-transparent border-b border-cyan-500/25 py-3 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all font-mono text-sm peer"
                  id="fullName"
                  placeholder="Full Name"
                />
                <label htmlFor="fullName" className="absolute left-0 -top-3.5 text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-cyan-400">
                  Full Name
                </label>
              </div>

              {/* Organization Name */}
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  disabled={isTransmitting}
                  value={formData.orgName}
                  onChange={(e) => setFormData(prev => ({ ...prev, orgName: e.target.value }))}
                  className="w-full bg-transparent border-b border-cyan-500/25 py-3 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all font-mono text-sm peer"
                  id="orgName"
                  placeholder="Organization"
                />
                <label htmlFor="orgName" className="absolute left-0 -top-3.5 text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-cyan-400">
                  Organization Name
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email Address */}
              <div className="relative group">
                <input 
                  type="email" 
                  required
                  disabled={isTransmitting}
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-transparent border-b border-cyan-500/25 py-3 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all font-mono text-sm peer"
                  id="email"
                  placeholder="Email"
                />
                <label htmlFor="email" className="absolute left-0 -top-3.5 text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-cyan-400">
                  Email Address
                </label>
              </div>

              {/* Phone Number */}
              <div className="relative group">
                <input 
                  type="tel" 
                  required
                  disabled={isTransmitting}
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full bg-transparent border-b border-cyan-500/25 py-3 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all font-mono text-sm peer"
                  id="phone"
                  placeholder="Phone"
                />
                <label htmlFor="phone" className="absolute left-0 -top-3.5 text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-cyan-400">
                  Phone Number
                </label>
              </div>
            </div>

            {/* Industry Dropdown */}
            <div className="relative flex flex-col pt-1 text-left">
              <label htmlFor="industry-select" className="text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase mb-1.5">
                Industry / Sector
              </label>
              <select
                id="industry-select"
                required
                disabled={isTransmitting}
                value={formData.industry}
                onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                className="w-full bg-[#080d16] border border-cyan-500/20 px-3 py-3 text-white focus:outline-none focus:border-cyan-400 font-mono text-xs md:text-sm tracking-wide rounded-xs appearance-none cursor-pointer"
              >
                <option value="" disabled className="text-white/20">-- SELECT SECTOR --</option>
                <option value="cafe">Cafe</option>
                <option value="restaurant">Restaurant</option>
                <option value="hotel">Hotel</option>
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="hospital">Hospital</option>
                <option value="retail">Retail</option>
                <option value="startup">Startup</option>
                <option value="industry">Industry</option>
                <option value="office">Office</option>
                <option value="other">Other / Custom Sector</option>
              </select>
            </div>

            {/* Challenge Description */}
            <div className="relative group pt-2">
              <textarea 
                required
                id="challenge-desc"
                disabled={isTransmitting}
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your challenge, objective, idea, or situation. The more context you provide, the better we can understand how to help."
                className="w-full bg-[#080d16]/80 border border-cyan-500/20 px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-cyan-400 transition-all font-mono text-xs md:text-sm leading-relaxed resize-none rounded-xs"
              />
              <label htmlFor="challenge-desc" className="text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase block mb-1">
                Challenge Description
              </label>
            </div>
            
            {/* Submit Button */}
            {!isTransmitting ? (
              <button 
                type="submit"
                className="group relative w-full py-4 bg-cyan-500 text-black font-display font-black text-xs tracking-[0.25em] overflow-hidden transition-all hover:scale-[1.01] mt-4 flex justify-center items-center gap-3 cursor-pointer hover:shadow-[0_0_25px_#00f3ff] border border-cyan-400 rounded-sm"
              >
                <span className="relative z-10 uppercase">START THE CONVERSATION</span>
                <Send size={14} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            ) : (
              <div className="mt-4 border border-cyan-400/30 p-4 bg-black rounded-sm">
                <div className="flex justify-between items-center text-[9px] font-mono text-cyan-400 tracking-widest mb-2">
                  <span>{transmitPhase}</span>
                  <span>{transmitProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#080d16] border border-cyan-500/20 overflow-hidden relative rounded-full">
                  <motion.div 
                    className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]"
                    animate={{ width: `${transmitProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                {isSuccess && (
                  <div className="mt-3 text-center text-xs font-mono text-[#39ff14] glow-green tracking-widest uppercase animate-pulse">
                    ▶ TRANS_OK: COGNITIVE UPLINK CONDUIT ENGAGED
                  </div>
                )}
              </div>
            )}
          </form>
        </motion.div>

        {/* Live Diagnostics Console (5 columns) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 cyber-card cyber-card-magenta p-6 rounded-lg bg-black/90 flex flex-col justify-between"
        >
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-pink-500/20 pb-3 mb-4">
              <Terminal size={14} className="text-pink-500 animate-pulse" />
              <span className="font-mono text-[9px] text-pink-500 tracking-widest uppercase font-black">
                DIAGNOSTIC_UPLINK_CONSOLE
              </span>
            </div>

            {/* Live Logs */}
            <div className="font-mono text-[11px] text-pink-500/80 space-y-3 max-h-[300px] overflow-y-auto pr-2 text-left leading-relaxed">
              {terminalLogs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-1">
                  <span className="text-pink-500/50">▶</span>
                  <span className={log.includes("[ SUCCESS ]") ? "text-[#39ff14]" : log.includes("[ WARNING ]") ? "text-yellow-400 animate-pulse" : ""}>
                    {log}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer details */}
          <div className="mt-6 pt-3 border-t border-pink-500/10 flex justify-between items-center text-[8px] font-mono text-pink-500/40">
            <div>GATEWAY: ACTIVE</div>
            <div>UPLINK: SECURE</div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
