"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";

// Custom cursor
import CustomCursor from "@/components/CustomCursor";

// Floating Header Navbar
import Navbar from "@/components/Navbar";

// High-fidelity Section Components
import HeroSection from "@/components/HeroSection";
import CoreTeamShowcase from "@/components/CoreTeamShowcase";
import WhoWeAre from "@/components/WhoWeAre";
import OurApproach from "@/components/OurApproach";
import ProjectsSection from "@/components/ProjectsSection"; // Repurposed as ProjectUniverse
import SkillsSection from "@/components/SkillsSection"; // Repurposed as WhyEchoSolvers
import Vision from "@/components/Vision";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  // Initialize Lenis Luxurious Smooth Scrolling immediately since boot is bypassed
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Luxurious exponential decay
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      {/* Global Interactive Custom Pointer */}
      <CustomCursor />

      {/* Floating Header Navbar */}
      <Navbar />

      {/* Corporate Content immediately visible */}
      <div className="transition-all duration-[1200ms] ease-out opacity-100 scale-100 block">
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 8.5: Core Team Showcase (Moved to the Top!) */}
        <CoreTeamShowcase />

        {/* Section 2: Who We Are */}
        <WhoWeAre />

        {/* Section 3: Our Approach */}
        <OurApproach />

        {/* Section 4: Project Universe */}
        <ProjectsSection />

        {/* Section 6: Why Echo Solvers */}
        <SkillsSection />

        {/* Section 9: Vision */}
        <Vision />

        {/* Section 10: Channels & Floating Discuss CTA */}
        <ContactFooter />
      </div>
    </main>
  );
}
