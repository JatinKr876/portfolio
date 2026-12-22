import React, { useEffect, useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SECTIONS, THEMES } from "./data/portfolioData";
import CosmicBackground from "./components/CosmicBackground";
import CustomCursor from "./components/CustomCursor";
import CinematicIntro from "./components/CinematicIntro";
import PortalTransition from "./components/PortalTransition";
import ClickWebSplash from "./components/ClickWebSplash";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SpidermanWebScroll from "./components/SpidermanWebScroll";
import HomeEducationSection from "./components/HomeEducationSection";
import HomeResumeSection from "./components/HomeResumeSection";
import EventGallery from "./components/EventGallery";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function PortfolioShell() {
  const [showIntro, setShowIntro] = useState(() => {
    return sessionStorage.getItem("jatin_universe_intro_seen") !== "true";
  });
  const [activeTheme, setActiveTheme] = useState(() => {
    const savedId = localStorage.getItem("jatin_universe_theme");
    return (
      THEMES.find((t) => t.id === savedId) ||
      THEMES.find((t) => t.id === "crimson") ||
      THEMES[0]
    );
  });
  const [isLightMode, setIsLightMode] = useState(() => {
    return localStorage.getItem("jatin_universe_light_mode") === "true";
  });
  const [activeTransition, setActiveTransition] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const currentSectionObj =
    SECTIONS.find((s) => s.path === location.pathname) || SECTIONS[0];

  useEffect(() => {
    document.body.classList.toggle("light-mode", isLightMode);
    localStorage.setItem("jatin_universe_light_mode", String(isLightMode));
  }, [isLightMode]);

  const handleSelectTheme = (theme) => {
    setActiveTheme(theme);
    localStorage.setItem("jatin_universe_theme", theme.id);
  };

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavigate = useCallback(
    (section) => {
      if (!section) return;
      if (section.path === location.pathname) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const isLongPortal =
        section.id === "about" || section.id === "certificates";
      const navigateDelay = isLongPortal ? 1550 : 280;
      const closeDelay = isLongPortal ? 2000 : 650;

      setActiveTransition({
        ...section,
        portalColor: activeTheme.primary,
        secondaryColor: activeTheme.secondary,
        timestamp: Date.now(),
      });

      setTimeout(() => {
        navigate(section.path);
        window.scrollTo({ top: 0, behavior: "instant" });
      }, navigateDelay);

      setTimeout(() => {
        setActiveTransition(null);
      }, closeDelay);
    },
    [location.pathname, navigate, activeTheme]
  );

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-[#EF4444]/30 flex flex-col">
      <CosmicBackground
        primaryColor={activeTheme.primary}
        secondaryColor={activeTheme.secondary}
      />
      <CustomCursor currentEmoji={currentSectionObj.emoji} />
      <ClickWebSplash activeTheme={activeTheme} />
      <SpidermanWebScroll activeTheme={activeTheme} />
      <PortalTransition activeTransition={activeTransition} />

      <AnimatePresence>
        {showIntro && (
          <CinematicIntro onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <Navbar
        activeSection={currentSectionObj.id}
        onNavigate={handleNavigate}
        activeTheme={activeTheme}
        onSelectTheme={handleSelectTheme}
        isLightMode={isLightMode}
        onToggleLightMode={() => setIsLightMode((prev) => !prev)}
      />

      <main className="relative z-10 flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection
                  onNavigate={handleNavigate}
                  activeTheme={activeTheme}
                />
                <HomeEducationSection activeTheme={activeTheme} />
                <HomeResumeSection activeTheme={activeTheme} />
                <EventGallery activeTheme={activeTheme} />
              </>
            }
          />
          <Route
            path="/about"
            element={<AboutSection activeTheme={activeTheme} />}
          />
          <Route path="/skills" element={<SkillsSection />} />
          <Route path="/projects" element={<ProjectsSection />} />
          <Route path="/experience" element={<ExperienceSection />} />
          <Route path="/certificates" element={<CertificatesSection />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route
            path="*"
            element={
              <>
                <HeroSection
                  onNavigate={handleNavigate}
                  activeTheme={activeTheme}
                />
                <EventGallery activeTheme={activeTheme} />
              </>
            }
          />
        </Routes>
      </main>

      <Footer
        onBackToTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      {showBackToTop && (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full glass-panel border transition-all duration-300 hover:scale-110"
          style={{
            borderColor: `${activeTheme.primary}66`,
            color: activeTheme.primary,
            boxShadow: `0 0 20px ${activeTheme.primary}44`,
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioShell />
    </BrowserRouter>
  );
}
