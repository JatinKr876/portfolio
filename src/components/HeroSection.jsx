import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, GraduationCap, Cpu, Mail, Code2 } from "lucide-react";
import DimensionalPortal from "./DimensionalPortal";
import { PERSONAL_INFO, SECTIONS, SOCIAL_LINKS } from "../data/portfolioData";

function LinkedInLogo({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramLogo({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const CARD_ICONS = {
  GitHub: Code2,
  LinkedIn: LinkedInLogo,
  Instagram: InstagramLogo,
  Email: Mail,
};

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
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-14 lg:pr-10">
        {/* Left: Hero Text & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-7"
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
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white mb-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4">
            <span className="inline-flex">
              {"HEY, I'M".split("").map((char, i) => (
                <motion.span
                  key={`hey-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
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
                  initial={{ opacity: 0, y: 28, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.24 + i * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, scale: 1.12 }}
                  className="inline-block text-transparent bg-clip-text cursor-default"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${primary}, ${secondary}, ${primary})`,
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
            className="text-lg sm:text-2xl font-display font-medium tracking-wide text-white/90 whitespace-pre-line mb-4"
          >
            {PERSONAL_INFO.heroStatement}
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xs sm:text-sm tracking-[0.25em] uppercase font-medium mb-5"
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
            className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-8"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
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

        {/* Right: Glassmorphic Profile Photo Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[330px]">
            {/* Top-Right Floating Study Pill */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-3 sm:-right-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#11131C]/95 backdrop-blur-md border border-white/15 shadow-xl"
            >
              <span
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${primary}25`, color: primary }}
              >
                <GraduationCap size={14} />
              </span>
              <span className="text-xs font-semibold text-white tracking-wide">
                B.Tech CSE-AIML
              </span>
            </motion.div>

            {/* Main Glassmorphic Card */}
            <div
              className="relative rounded-3xl p-4 bg-[#10121A]/85 backdrop-blur-xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
              style={{
                boxShadow: `0 24px 60px rgba(0,0,0,0.65), 0 0 36px ${primary}18`,
              }}
            >
              {/* Photo Frame */}
              <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0A0C12] mb-4 group">
                <img
                  src="/jatin-photo.jpg"
                  alt="Jatin Kumar"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(to top, rgba(16,18,26,0.45) 0%, transparent 35%)`,
                  }}
                />
              </div>

              {/* Name & Study Caption */}
              <div className="px-1 mb-4">
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Jatin Kumar
                </h2>
                <p
                  className="text-xs sm:text-sm font-medium mt-1 flex items-center gap-2"
                  style={{ color: secondary }}
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block shrink-0"
                    style={{
                      backgroundColor: primary,
                      boxShadow: `0 0 8px ${primary}`,
                    }}
                  />
                  <span>Tech &amp; AI/ML Enthusiast</span>
                </p>
                <p className="text-[11px] text-[#A1A1AA] mt-0.5 pl-4">
                  IMS Engineering College, Ghaziabad
                </p>
              </div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-2.5 px-1 pb-2">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = CARD_ICONS[item.name] || Mail;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 flex items-center justify-center text-[#A1A1AA] hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Bottom-Left Floating Domain Pill */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-3 sm:-left-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#11131C]/95 backdrop-blur-md border border-white/15 shadow-xl"
            >
              <span
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${secondary}25`, color: secondary }}
              >
                <Cpu size={14} />
              </span>
              <span className="text-xs font-semibold text-white tracking-wide">
                AI, Web3 &amp; Cloud
              </span>
            </motion.div>
          </div>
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
