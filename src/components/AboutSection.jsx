import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Compass, Cpu } from "lucide-react";
import { PERSONAL_INFO, EDUCATION } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";
import SpidermanLeaning from "./SpidermanLeaning";

export default function AboutSection({ activeTheme }) {
  const primary = activeTheme?.primary || "#38BDF8";
  const secondary = activeTheme?.secondary || "#0EA5E9";

  return (
    <section
      id="about"
      className="relative pt-32 pb-24 sm:pb-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <AnimatedHeading
        eyebrow="01 // IDENTITY GATEWAY"
        title={PERSONAL_INFO.aboutHeading}
        accentColor={primary}
        secondaryColor={secondary}
        as="h1"
        className="mb-14"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Profile Placeholder + Education Cards */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-5"
        >
          {/* Profile Photo Card + Leaning Spider-Man */}
          <div className="relative">
            <SpidermanLeaning />
            <div className="relative group rounded-2xl p-4 glass-panel border border-white/10 overflow-hidden">
              <div className="aspect-[4/4] rounded-xl bg-[#080808] border border-white/10 relative overflow-hidden">
                <img
                  src="/jatin-about.jpg"
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent">
                  <p className="font-display font-bold text-lg text-white keep-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p
                    className="text-xs tracking-[0.2em] uppercase mt-0.5"
                    style={{ color: primary }}
                  >
                    {PERSONAL_INFO.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education Cards (IMS Present + 12th 79% + 10th 75%) */}
          <div className="space-y-4">
            <p
              className="text-[11px] tracking-[0.25em] uppercase font-semibold px-1"
              style={{ color: primary }}
            >
              EDUCATION TIMELINE
            </p>
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.level}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl p-5 glass-panel border border-white/10 hover:border-white/25 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="p-2.5 rounded-xl shrink-0"
                      style={{
                        backgroundColor: `${edu.accent}1A`,
                        color: edu.accent,
                      }}
                    >
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {edu.level}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase shrink-0"
                    style={{
                      backgroundColor: `${edu.accent}22`,
                      color: edu.accent,
                      border: `1px solid ${edu.accent}55`,
                    }}
                  >
                    {edu.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Story, Interests, Learning Journey */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Bio Card */}
          <div className="rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 space-y-4">
            {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Interests & Current Learning */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 glass-panel border border-white/10 hover:border-white/25 transition-colors">
              <div
                className="flex items-center gap-2.5 mb-4"
                style={{ color: primary }}
              >
                <Compass size={18} />
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase">
                  CORE INTERESTS
                </h3>
              </div>
              <ul className="space-y-2">
                {PERSONAL_INFO.interests.map((interest, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[#A1A1AA] flex items-center gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: primary }}
                    />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-6 glass-panel border border-white/10 hover:border-white/25 transition-colors">
              <div
                className="flex items-center gap-2.5 mb-4"
                style={{ color: secondary }}
              >
                <Cpu size={18} />
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase">
                  LEARNING JOURNEY
                </h3>
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {PERSONAL_INFO.learningJourney}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
