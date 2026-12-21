import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function HomeEducationSection({ activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <AnimatedHeading
        eyebrow="ACADEMIC FOUNDATION"
        title="EDUCATION."
        accentColor={primary}
        secondaryColor={secondary}
        className="mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EDUCATION.map((edu, idx) => {
          const Icon = idx === 0 ? GraduationCap : idx === 1 ? Award : BookOpen;
          return (
            <motion.div
              key={edu.level}
              initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl p-6 glass-panel border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-75 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, transparent, ${edu.accent}, transparent)`,
                }}
              />

              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className="p-3 rounded-xl"
                    style={{
                      backgroundColor: `${edu.accent}1A`,
                      color: edu.accent,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <span
                    className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                    style={{
                      backgroundColor: `${edu.accent}22`,
                      color: edu.accent,
                      border: `1px solid ${edu.accent}55`,
                    }}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug mb-2">
                  {edu.level}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {edu.institution}
                </p>
              </div>

              {edu.period && (
                <p className="text-xs font-mono tracking-wider uppercase text-white/60 mt-6 pt-4 border-t border-white/10">
                  {edu.period}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
