import { useState, useCallback } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ScrollZoomParticles from "./components/ScrollZoomParticles";
import LenisScroll from "./components/LenisScroll";
import "./styles/globals.css";

export default function App() {
  const [, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleContactClick = () => {
    window.dispatchEvent(new CustomEvent("portfolio:warp"));
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05020D] text-white selection:bg-[#A855F7]/40 selection:text-white overflow-x-hidden">
      {/* 0. Cinematic Full-Screen Preloader */}
      <Loader onComplete={handleLoaderComplete} />

      {/* Smooth Scrolling (Lenis synced with GSAP ScrollTrigger) */}
      <LenisScroll />

      {/* 1. Global Three.js Scroll-Zoom Particle Field */}
      <ScrollZoomParticles />

      {/* 2. Sticky Glass Navigation Bar */}
      <Navbar onContactClick={handleContactClick} />

      {/* 3. Main Portfolio Sections */}
      <main className="relative z-10">
        <Hero onContactClick={handleContactClick} />
        <StatsSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* 4. Minimal Footer */}
      <Footer />
    </div>
  );
}
