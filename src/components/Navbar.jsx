import React, { useEffect, useState, useRef } from "react";
import { Menu, X, Palette, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SECTIONS, THEMES } from "../data/portfolioData";

export default function Navbar({
  activeSection,
  onNavigate,
  activeTheme,
  onSelectTheme,
  isLightMode,
  onToggleLightMode,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 40);
      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (section) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Scroll progress indicator (GPU scaleX, 0 React re-renders) */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: "scaleX(0)",
            background: `linear-gradient(90deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
          }}
        />
      </div>

      <nav
        className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "mt-3 rounded-2xl glass-panel shadow-2xl shadow-black/50 py-3"
            : "mt-2 py-4 bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            onClick={() => handleNavClick(SECTIONS[0])}
            className="text-left group flex items-center gap-2.5 shrink-0"
          >
            <span
              className="w-2.5 h-2.5 rounded-full group-hover:scale-125 transition-transform"
              style={{
                backgroundColor: activeTheme.primary,
                boxShadow: `0 0 12px ${activeTheme.primary}`,
              }}
            />
            <span className="font-display font-bold tracking-[0.18em] text-sm sm:text-base text-white">
              JATIN<span style={{ color: activeTheme.primary }}>.</span>UNIVERSE
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    onClick={() => handleNavClick(sec)}
                    className={`relative px-3 py-2 text-[11px] font-medium tracking-[0.15em] uppercase transition-colors ${
                      isActive ? "text-white" : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {sec.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full"
                        style={{
                          backgroundColor: activeTheme.primary,
                          boxShadow: `0 0 10px ${activeTheme.primary}`,
                        }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Upper-Side Dynamic Theme Switcher & Dark/Light Toggle (Desktop) */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass-panel border border-white/10">
              <Palette size={13} className="text-[#A1A1AA] mr-1" />
              {THEMES.map((t) => {
                const selected = activeTheme.id === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => onSelectTheme(t)}
                    title={`Theme: ${t.name}`}
                    aria-label={`Switch theme to ${t.name}`}
                    className={`w-4 h-4 rounded-full transition-transform duration-200 ${
                      selected ? "scale-125 ring-2 ring-white" : "opacity-65 hover:opacity-100 hover:scale-110"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                    }}
                  />
                );
              })}
            </div>

            <button
              onClick={onToggleLightMode}
              title={isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"}
              aria-label="Toggle dark or light theme"
              className="p-2 rounded-full glass-panel border border-white/10 text-[#A1A1AA] hover:text-white transition-colors"
            >
              {isLightMode ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-[#A1A1AA] hover:text-white border border-white/10"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden pt-3 pb-2"
            >
              {/* Mobile Theme Switcher & Dark/Light Toggle */}
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA] flex items-center gap-1.5">
                  <Palette size={13} /> Theme
                </span>
                <div className="flex items-center gap-2">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onSelectTheme(t)}
                      aria-label={`Switch theme to ${t.name}`}
                      className={`w-5 h-5 rounded-full ${
                        activeTheme.id === t.id ? "ring-2 ring-white scale-110" : "opacity-70"
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                      }}
                    />
                  ))}
                  <button
                    onClick={onToggleLightMode}
                    aria-label="Toggle dark or light theme"
                    className="p-1.5 rounded-full border border-white/15 text-[#A1A1AA] hover:text-white ml-1"
                  >
                    {isLightMode ? <Moon size={14} /> : <Sun size={14} />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-white/10 pt-3">
                {SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => handleNavClick(sec)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span>{sec.label}</span>
                      <span>{sec.emoji}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
