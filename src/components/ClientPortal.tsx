"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth, db, googleProvider } from "@/lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut, 
  User, 
  RecaptchaVerifier, 
  signInWithPhoneNumber, 
  ConfirmationResult 
} from "firebase/auth";
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  limit, 
  DocumentData 
} from "firebase/firestore";
import { Terminal, Shield, Sparkles, Send, Phone, Lock, LogOut, CheckCircle, RefreshCw } from "lucide-react";

interface ClientPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ClientPortal({ isOpen, onClose }: ClientPortalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authMethod, setAuthMethod] = useState<"google" | "phone" | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Phone Authentication States
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  // Firestore Submissions State
  const [submissions, setSubmissions] = useState<DocumentData[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  // ESC Key to close portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Sync Auth State & Fetch Firestore Data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchClientSubmissions(currentUser);
      } else {
        setSubmissions([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch Firestore inquiries submitted by this specific client
  const fetchClientSubmissions = async (currentUser: User) => {
    setLoadingSubmissions(true);
    try {
      const submissionsRef = collection(db, "submissions");
      let q = query(
        submissionsRef,
        where("email", "==", currentUser.email || "---"),
        orderBy("createdAt", "desc"),
        limit(5)
      );

      // If user signed in with phone instead
      if (currentUser.phoneNumber) {
        q = query(
          submissionsRef,
          where("phone", "==", currentUser.phoneNumber),
          orderBy("createdAt", "desc"),
          limit(5)
        );
      }

      const querySnapshot = await getDocs(q);
      const docs: DocumentData[] = [];
      querySnapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() });
      });
      setSubmissions(docs);
    } catch (err) {
      console.error("Firestore loading error: ", err);
    } finally {
      setLoadingSubmissions(false);
    }
  };

  // Google Authentication Trigger
  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      fetchClientSubmissions(result.user);
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/configuration-not-found") {
        setErrorMsg("AUTHENTICATION SERVICE INACTIVE. Please go to your Firebase Console, navigate to Build > Authentication > Sign-in method, click 'Get started', and enable Google Sign-In.");
      } else {
        setErrorMsg(err.message || "Google Access Handshake Refused.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Setup Hidden Recaptcha for SMS authentication
  const setupRecaptcha = () => {
    if (recaptchaVerifierRef.current) return;
    try {
      recaptchaVerifierRef.current = new RecaptchaVerifier(auth, "recaptcha-container-portal", {
        size: "invisible",
        callback: () => {
          console.log("Recaptcha resolved");
        }
      });
    } catch (err) {
      console.error("Recaptcha configuration failed", err);
    }
  };

  // Send OTP SMS Verification Code
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;

    setLoading(true);
    setErrorMsg("");
    setupRecaptcha();

    const verifier = recaptchaVerifierRef.current;
    if (!verifier) {
      setErrorMsg("Recaptcha verification node offline.");
      setLoading(false);
      return;
    }

    try {
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      setConfirmationResult(confirmation);
      setOtpSent(true);
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/configuration-not-found") {
        setErrorMsg("AUTHENTICATION SERVICE INACTIVE. Please go to your Firebase Console, navigate to Build > Authentication > Sign-in method, click 'Get started', and enable the Phone Sign-In provider.");
      } else {
        setErrorMsg(err.message || "Uplink to SMS Telecom node refused.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP SMS Verification Code
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || !confirmationResult) return;

    setLoading(true);
    setErrorMsg("");

    try {
      const result = await confirmationResult.confirm(otpCode);
      setUser(result.user);
      fetchClientSubmissions(result.user);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Verification code rejected. Session terminated.");
    } finally {
      setLoading(false);
    }
  };

  // Safe Sign Out Conduit Disconnect
  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      setOtpSent(false);
      setOtpCode("");
      setPhoneNumber("");
      setAuthMethod(null);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md scanlines-overlay"
      >
        <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 180 }}
          className="w-full max-w-4xl bg-black/90 border border-cyan-500/30 box-glow-cyan rounded-lg overflow-hidden relative z-50 p-6 md:p-8 flex flex-col md:flex-row gap-8"
        >
          {/* Diagnostic sweeping laser lines */}
          <div className="laser-scanner opacity-25" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-6 text-white/50 hover:text-cyan-400 hover:scale-105 transition-all text-[9px] font-mono tracking-widest bg-black px-4 py-2 border border-white/10 rounded-xs cursor-pointer z-50 shadow-md"
          >
            ✕ SHUTDOWN GATEWAY
          </button>

          {/* Left Column: Cyber Grid Telemetry Graphic */}
          <div className="flex-1 flex flex-col justify-between p-6 bg-[#080d16]/30 border border-cyan-500/10 rounded-md relative overflow-hidden min-h-[200px] md:min-h-0">
            {/* Radar ring backdrops */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-20">
              <div className="absolute w-[240px] h-[240px] rounded-full border border-cyan-500 border-dashed animate-[spin_40s_linear_infinite]" />
              <div className="absolute w-[160px] h-[160px] rounded-full border border-cyan-500 animate-[spin_20s_linear_infinite_reverse]" />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] text-cyan-400 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                  <span>GATEWAY_SYS: ONLINE</span>
                </div>
                <h3 className="text-2xl font-black font-display tracking-widest text-white uppercase leading-tight">
                  ECHO SOLVERS<br/>
                  <span className="text-cyan-400 glow-cyan">SECURE ACCESS</span>
                </h3>
              </div>

              {/* Dynamic Console Telemetry Logs */}
              <div className="mt-8 font-mono text-[8px] text-cyan-400/40 space-y-1.5 uppercase tracking-wider">
                <div>// SEC_PROT: LEVEL_ALPHA_8</div>
                <div>// LATENCY_REF: {Math.random() < 0.5 ? "0.04MS" : "0.05MS"} (STABLE)</div>
                <div>// NODE_TUNNEL: SECURED // SHA_256</div>
                {user ? (
                  <>
                    <div className="text-green-400">// CLIENT_UPLINK: ONLINE</div>
                    <div className="text-white/60">// ID_HASH: {user.uid.slice(0, 16)}...</div>
                  </>
                ) : (
                  <div className="text-pink-500/80 animate-pulse">// CLIENT_UPLINK: STANDBY</div>
                )}
              </div>
            </div>

            {/* Container for hidden Firebase recaptcha */}
            <div id="recaptcha-container-portal" />
          </div>

          {/* Right Column: Interactive Login/Dashboard Panel */}
          <div className="flex-1 flex flex-col justify-between min-h-[350px]">
            {!user ? (
              /* SIGNED OUT STATE: Authentication Menu */
              <div className="flex flex-col justify-center h-full space-y-6">
                <div>
                  <div className="font-mono text-[9px] text-cyan-400/50 uppercase tracking-[0.2em] mb-1">▶ ACCESS_GATEWAY</div>
                  <h4 className="text-lg font-bold font-display text-white uppercase tracking-wider">SELECT AUTHENTICATION METHOD</h4>
                  <p className="text-xs text-white/50 font-body mt-2 leading-relaxed">
                    Connect your credentials to access your secure Client Console. This links your active inquiries and custom diagnostics directly to the ECHO SOLVERS core.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 border border-pink-500/30 bg-pink-950/20 text-pink-500 font-mono text-[10px] tracking-wide rounded-sm uppercase">
                    ⚠ FAULT: {errorMsg}
                  </div>
                )}

                {authMethod === null ? (
                  <div className="space-y-4 pt-4">
                    {/* Method 1: Google Access popup */}
                    <button
                      onClick={handleGoogleSignIn}
                      disabled={loading}
                      className="group flex items-center justify-center gap-3 w-full py-4 bg-cyan-500 text-black font-display font-black text-xs tracking-[0.25em] uppercase hover:shadow-[0_0_20px_#00f3ff] transition-all duration-300 border border-cyan-400 rounded-sm cursor-pointer"
                    >
                      {/* Premium inline Google SVG */}
                      <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                        <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.555 0-6.435-2.88-6.435-6.435s2.88-6.435 6.435-6.435c1.6 0 3.056.586 4.184 1.545l3.05-3.05c-1.956-1.83-4.52-2.956-7.234-2.956-6.195 0-11.2 5.005-11.2 11.2s5.005 11.2 11.2 11.2c5.96 0 10.96-4.28 10.96-11.2 0-.765-.082-1.505-.226-2.227H12.24z"/>
                      </svg>
                      <span>UPLINK VIA GOOGLE ACCESS</span>
                    </button>

                    {/* Method 2: Phone access button trigger */}
                    <button
                      onClick={() => setAuthMethod("phone")}
                      disabled={loading}
                      className="flex items-center justify-center gap-3 w-full py-4 bg-transparent text-white border border-white/20 font-display font-black text-xs tracking-[0.25em] uppercase hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 rounded-sm cursor-pointer"
                    >
                      <Phone size={14} />
                      <span>UPLINK VIA SECURE SMS CONDUIT</span>
                    </button>
                  </div>
                ) : (
                  /* Phone OTP Form Logic */
                  <div className="space-y-4 pt-2">
                    <button 
                      onClick={() => { setAuthMethod(null); setOtpSent(false); }}
                      className="text-[8px] font-mono text-cyan-400/50 hover:text-cyan-400 uppercase tracking-widest cursor-pointer"
                    >
                      ◀ Back to access methods
                    </button>

                    {!otpSent ? (
                      /* Phone Number Input */
                      <form onSubmit={handleSendOTP} className="space-y-4">
                        <div className="flex flex-col gap-1.5 text-left">
                          <label className="text-cyan-400/50 text-[9px] font-mono tracking-widest uppercase">Phone number (with country code):</label>
                          <input
                            type="tel"
                            required
                            disabled={loading}
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="e.g. +917337222357 or +15550199"
                            className="w-full bg-[#080d16] border border-cyan-500/20 px-3 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono tracking-wide rounded-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-cyan-500 text-black font-display font-black text-[10px] tracking-[0.2em] uppercase hover:shadow-[0_0_15px_#00f3ff] transition-all cursor-pointer rounded-sm"
                        >
                          {loading ? <RefreshCw size={12} className="animate-spin" /> : <Send size={12} />}
                          <span>TRANSMIT OTP CONDUIT</span>
                        </button>
                      </form>
                    ) : (
                      /* SMS Code Input */
                      <form onSubmit={handleVerifyOTP} className="space-y-4">
                        <div className="flex flex-col gap-1.5 text-left">
                          <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-widest">
                            <span className="text-green-400">✔ OTP TRANSMITTED SECURELY</span>
                            <button 
                              type="button" 
                              onClick={() => setOtpSent(false)} 
                              className="text-cyan-400/50 hover:text-cyan-400 cursor-pointer"
                            >
                              [ Change phone ]
                            </button>
                          </div>
                          <input
                            type="text"
                            required
                            disabled={loading}
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            placeholder="ENTER 6-DIGIT SECURITY CODE"
                            className="w-full bg-[#080d16] border border-cyan-500/20 px-3 py-3 text-center text-lg tracking-[0.3em] font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 rounded-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-green-500 text-black font-display font-black text-[10px] tracking-[0.2em] uppercase hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all cursor-pointer rounded-sm"
                        >
                          {loading ? <RefreshCw size={12} className="animate-spin" /> : <Lock size={12} />}
                          <span>VERIFY SECURITY UPLINK</span>
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            ) : (
              /* SIGNED IN STATE: Client Developer Profile Console Dashboard */
              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between border-b border-cyan-500/10 pb-4 mb-4 text-left">
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img 
                          src={user.photoURL} 
                          alt={user.displayName || "Avatar"} 
                          className="w-12 h-12 rounded-full border border-cyan-400/40 object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full border border-cyan-500/40 bg-cyan-950/20 flex items-center justify-center font-mono text-lg font-bold text-cyan-400 shadow-md">
                          {user.displayName ? user.displayName.slice(0,2).toUpperCase() : "CL"}
                        </div>
                      )}
                      <div>
                        <div className="font-mono text-[8px] text-cyan-400/50 uppercase tracking-widest">Logged In Client:</div>
                        <h4 className="text-base font-bold font-display text-white uppercase tracking-wider">
                          {user.displayName || "SECURE CLIENT CONDUIT"}
                        </h4>
                        <span className="font-mono text-[9px] text-white/50 lowercase">
                          {user.email || user.phoneNumber || "Verified Client Uplink"}
                        </span>
                      </div>
                    </div>

                    <button 
                      onClick={handleSignOut}
                      className="group flex items-center gap-1.5 border border-pink-500/20 hover:border-pink-500 bg-pink-950/5 hover:bg-pink-500 text-pink-500 hover:text-black font-mono text-[8px] font-bold px-3 py-2 uppercase rounded-xs transition-all cursor-pointer shadow-md"
                    >
                      <LogOut size={10} className="group-hover:-translate-x-0.5 transition-transform" />
                      <span>DISCONNECT</span>
                    </button>
                  </div>

                  {/* Submission Stream Section */}
                  <div className="text-left mt-6">
                    <div className="flex items-center justify-between mb-3 border-b border-cyan-500/5 pb-1">
                      <span className="font-mono text-[9px] text-cyan-400/50 uppercase tracking-widest">▶ RECENT_COGNITIVE_SUBMISSIONS</span>
                      <button 
                        onClick={() => fetchClientSubmissions(user)}
                        className="text-[8px] font-mono text-cyan-400 hover:text-white transition-colors cursor-pointer"
                      >
                        [ refresh ]
                      </button>
                    </div>

                    {loadingSubmissions ? (
                      <div className="py-6 text-center text-xs font-mono text-white/30 uppercase tracking-[0.2em] animate-pulse">
                        Resolving telemetry logs...
                      </div>
                    ) : submissions.length > 0 ? (
                      <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                        {submissions.map((sub, i) => (
                          <div key={sub.id || i} className="p-3 border border-cyan-500/10 bg-[#080d16]/30 rounded-xs flex flex-col justify-between font-mono text-[10px] text-cyan-300/80 leading-normal">
                            <div className="flex justify-between items-center border-b border-cyan-500/5 pb-1 mb-1 text-[8px] text-cyan-400/40">
                              <span>NODE_ID: {sub.id?.slice(0, 10).toUpperCase() || `SUB_0${i + 1}`}</span>
                              <span>SECTOR: {sub.industry?.toUpperCase() || "CUSTOM"}</span>
                            </div>
                            <div className="text-white font-sans text-xs font-semibold truncate uppercase">{sub.orgName || "Private Challenge"}</div>
                            <p className="text-[10px] text-white/50 line-clamp-2 mt-1 font-body">{sub.description}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 border border-cyan-500/10 bg-black/60 rounded-xs flex flex-col items-center justify-center text-center font-mono text-[10px] text-white/40 uppercase tracking-[0.15em] py-8">
                        <CheckCircle size={16} className="text-cyan-500/30 mb-2" />
                        <span>No submissions logged under these credentials.</span>
                        <span className="text-[8px] text-cyan-400/30 mt-1">Contact an engineering node below via WhatsApp/Email to initialize telemetry!</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-cyan-500/10 pt-4 mt-6 flex justify-between items-center font-mono text-[8px] text-cyan-400/40 uppercase tracking-widest">
                  <div>CONDUIT: SECURE</div>
                  <div>SEC_LEVEL: CLASS_4</div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
