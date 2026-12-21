import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative pt-32 pb-24 sm:pb-32 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <AnimatedHeading
        eyebrow="04 // CHRONICLE GATE"
        title="MY JOURNEY SO FAR."
        accentColor="#D6A64F"
        secondaryColor="#FF8A24"
        as="h1"
        className="mb-14"
      />

      <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-10">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="relative group"
          >
            {/* Glowing Timeline Indicator */}
            <span
              className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#080808] transition-transform duration-300 group-hover:scale-125"
              style={{
                backgroundColor: exp.accent,
                boxShadow: `0 0 14px ${exp.accent}`,
              }}
            />

            <div className="rounded-2xl p-6 sm:p-7 glass-panel border border-white/10 hover:border-white/25 transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase"
                  style={{ color: exp.accent }}
                >
                  <Award size={13} />
                  {exp.category}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                {exp.title}
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
