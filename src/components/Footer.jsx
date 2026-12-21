import React from "react";
import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer({ onBackToTop }) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080808]/90 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
        <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#D6A64F] font-medium">
          {PERSONAL_INFO.footerQuote}
        </p>

        <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-[0.18em] text-white">
          {PERSONAL_INFO.name}
        </h2>

        <button
          data-magnetic
          onClick={onBackToTop}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-white/15 hover:border-[#FF8A24]/60 text-xs font-medium tracking-[0.2em] uppercase text-[#A1A1AA] hover:text-white transition-all"
        >
          <ArrowUp size={14} className="text-[#FF8A24]" />
          BACK TO TOP
        </button>

        <p className="text-xs text-[#A1A1AA]/70">{PERSONAL_INFO.copyright}</p>
      </div>
    </footer>
  );
}
