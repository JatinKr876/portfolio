import React from "react";
import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer({ onBackToTop, activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080808]/90 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
        <p
          className="text-xs sm:text-sm tracking-[0.25em] uppercase font-medium"
          style={{ color: secondary }}
        >
          {PERSONAL_INFO.footerQuote}
        </p>

        <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-[0.18em] text-white">
          {PERSONAL_INFO.name}
        </h2>

        <button
          data-magnetic
          onClick={onBackToTop}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-white/15 hover:border-[var(--theme-primary)] text-xs font-medium tracking-[0.2em] uppercase text-[#A1A1AA] hover:text-white transition-all"
        >
          <ArrowUp size={14} style={{ color: primary }} />
          BACK TO TOP
        </button>

        <p className="text-xs text-[#A1A1AA]/70">{PERSONAL_INFO.copyright}</p>
      </div>
    </footer>
  );
}
