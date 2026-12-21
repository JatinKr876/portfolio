import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import DimensionalPortal from "./DimensionalPortal";
import { PERSONAL_INFO, SECTIONS } from "../data/portfolioData";

export default function HeroSection({ onNavigate, activeTheme }) {
  const aboutSection = SECTIONS.find((s) => s.id === "about");
  const contactSection = SECTIONS.find((s) => s.id === "contact");

  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden"
    >
      {/* Doctor Strange-inspired Magical Energy Ring behind Hero Content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-70">
        <DimensionalPortal
          size={540}
          primaryColor={primary}
          secondaryColor={secondary}
          intensity={1.25}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-8"
          style={{ border: `1px solid ${primary}4D` }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span
            className="text-[11px] font-medium tracking-[0.22em] uppercase"
            style={{ color: secondary }}
          >
            {PERSONAL_INFO.availability}
          </span>
        </motion.div>

        {/* Main Heading: letter-by-letter animated reveal on page open */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-4 flex flex-wrap items-center justify-center gap-x-4">
          <span className="inline-flex">
            {"HEY, I'M".split("").map((char, i) => (
              <motion.span
                key={`hey-${i}`}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.4, delay: i * 0.035 }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
          <span className="inline-flex">
            {"JATIN KUMAR.".split("").map((char, i) => (
              <motion.span
                key={`name-${i}`}
                initial={{ opacity: 0, y: 34, scale: 0.85, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.45,
                  delay: 0.28 + i * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.12 }}
                className="inline-block text-transparent bg-clip-text cursor-default"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${primary}, ${secondary}, ${primary})`,
                  filter: `drop-shadow(0 0 18px ${primary}44)`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Alternative Hero Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg sm:text-2xl md:text-3xl font-display font-medium tracking-wide text-white/90 whitespace-pre-line mb-4"
        >
          {PERSONAL_INFO.heroStatement}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-xs sm:text-sm tracking-[0.25em] uppercase font-medium mb-6"
          style={{ color: secondary }}
        >
          {PERSONAL_INFO.subtitle}
        </motion.p>

        {/* Intro Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-10"
        >
          {PERSONAL_INFO.intro}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            data-magnetic
            onClick={() => onNavigate(aboutSection)}
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[#080808] font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase hover:scale-105 transition-all duration-300"
            style={{
              background: `linear-gradient(90deg, ${primary}, ${secondary})`,
              boxShadow: `0 0 28px ${primary}55`,
            }}
          >
            <Sparkles size={16} />
            EXPLORE MY UNIVERSE
          </button>

          <button
            data-magnetic
            onClick={() => onNavigate(contactSection)}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-panel border border-white/15 hover:border-white/40 text-white font-display font-semibold text-xs sm:text-sm tracking-[0.16em] uppercase hover:scale-105 transition-all duration-300"
          >
            LET&apos;S CONNECT
          </button>
        </motion.div>
      </div>

      {/* Moving Text Marquee */}
      <div className="relative z-10 w-full border-y border-white/10 bg-[#111111]/40 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...PERSONAL_INFO.marqueeItems, ...PERSONAL_INFO.marqueeItems, ...PERSONAL_INFO.marqueeItems].map(
            (item, idx) => (
              <span
                key={idx}
                className="text-xs sm:text-sm font-display tracking-[0.3em] uppercase text-[#A1A1AA] flex items-center gap-10"
              >
                <span>{item}</span>
                <span style={{ color: primary }}>•</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-8 flex flex-col items-center gap-2 text-[#A1A1AA]"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">SCROLL</span>
        <ArrowDown size={16} className="animate-bounce" style={{ color: primary }} />
      </motion.div>
    </section>
  );
}
