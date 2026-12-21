import React from "react";
import { motion } from "framer-motion";
import { FileText, Sparkles, Terminal, Download } from "lucide-react";
import { RESUME_DATA } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function HomeResumeSection({ activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <AnimatedHeading
          eyebrow="DYNAMIC DOSSIER"
          title={RESUME_DATA.heading}
          accentColor={primary}
          secondaryColor={secondary}
        />
        <motion.span
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono tracking-widest uppercase text-[#A1A1AA]"
        >
          <Sparkles size={13} style={{ color: primary }} />
          AI • WEB3 • FULL-STACK
        </motion.span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl p-6 sm:p-10 glass-panel border border-white/10 relative overflow-hidden"
      >
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${primary}, ${secondary}, transparent)`,
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <FileText size={20} style={{ color: primary }} />
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {RESUME_DATA.name}
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-mono text-[#A1A1AA]">
              {RESUME_DATA.contactLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {RESUME_DATA.interests.map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase"
                style={{
                  backgroundColor: `${primary}1A`,
                  color: primary,
                  border: `1px solid ${primary}44`,
                }}
              >
                {item}
              </span>
            ))}
            <a
              data-magnetic
              href="/Jatin_Kumar_Resume.pdf"
              download="Jatin_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[#080808] font-display font-bold text-xs tracking-[0.14em] uppercase hover:scale-105 transition-transform"
              style={{
                background: `linear-gradient(90deg, ${primary}, ${secondary})`,
                boxShadow: `0 0 20px ${primary}44`,
              }}
            >
              <Download size={14} />
              DOWNLOAD RESUME
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.25em] uppercase font-semibold text-white/70 flex items-center gap-2">
              <Terminal size={14} style={{ color: secondary }} />
              PROFESSIONAL SUMMARY
            </p>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {RESUME_DATA.summary}
            </p>
            <p className="text-xs font-mono text-white/70 pt-2">
              {RESUME_DATA.internship}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.25em] uppercase font-semibold text-white/70 mb-4">
              CORE STACK
            </p>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] border border-white/10 text-white/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
