import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, BrainCircuit, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";
import SkillLogo from "./SkillLogo";

const ICONS = {
  PROGRAMMING: Code2,
  "WEB DEVELOPMENT": Globe,
  "AI & MACHINE LEARNING": BrainCircuit,
  TOOLS: Wrench,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative pt-32 pb-24 sm:pb-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <AnimatedHeading
        eyebrow="02 // TECH ARSENAL"
        title="MY TECH ARSENAL."
        accentColor="#38BDF8"
        secondaryColor="#8B5CF6"
        as="h1"
        className="mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const Icon = ICONS[cat.title] || Code2;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 hover:border-white/25 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle top accent glow */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, transparent, ${cat.accent}, transparent)`,
                }}
              />

              <div className="flex items-center gap-3 mb-6">
                <div
                  className="p-2.5 rounded-xl"
                  style={{
                    backgroundColor: `${cat.accent}1A`,
                    color: cat.accent,
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    title={skill}
                    aria-label={skill}
                    className="group/logo relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/[0.08] flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                  >
                    <SkillLogo name={skill} size={34} />
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
