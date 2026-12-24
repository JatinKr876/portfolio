import React from "react";
import { motion } from "framer-motion";
import { Award, FileText, ExternalLink, Download } from "lucide-react";
import { PUBLIC_CERTIFICATES } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function CertificatesSection({ activeTheme }) {
  const primary = activeTheme?.primary || "#D6A64F";
  const secondary = activeTheme?.secondary || "#38BDF8";

  return (
    <section
      id="certificates"
      className="relative pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto min-h-screen"
    >
      <div className="mb-12">
        <AnimatedHeading
          eyebrow="05 // VAULT OF CREDENTIALS"
          title="MY CERTIFICATES."
          accentColor={primary}
          secondaryColor={secondary}
          as="h1"
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base text-[#A1A1AA] mt-3 max-w-2xl"
        >
          Verified technical certificates, virtual internship completions, and
          hackathon credentials.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PUBLIC_CERTIFICATES.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 36, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: (idx % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -6, scale: 1.015 }}
            className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-[var(--theme-primary)] transition-all duration-300 flex flex-col justify-between"
          >
            {/* Theme Accent Bar */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 + (idx % 3) * 0.06 }}
              className="absolute top-0 left-0 right-0 h-[2px] origin-left opacity-80 group-hover:opacity-100 transition-opacity"
              style={{
                background: `linear-gradient(90deg, ${primary}, ${secondary}, transparent)`,
              }}
            />

            <div className="p-6">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${primary}22`,
                    color: primary,
                  }}
                >
                  <Award size={22} />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider uppercase text-[#A1A1AA]">
                  <FileText size={13} style={{ color: primary }} />
                  PDF
                </span>
              </div>

              <p
                className="text-[11px] tracking-[0.2em] uppercase font-semibold"
                style={{ color: primary }}
              >
                {cert.issuer}
              </p>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1.5 leading-snug">
                {cert.title}
              </h3>
            </div>

            <div className="px-6 py-4 border-t border-white/10 flex items-center gap-3">
              <a
                href={cert.src}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/15 text-white transition-colors"
              >
                <ExternalLink size={13} />
                View
              </a>
              <a
                href={cert.src}
                download
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border text-white transition-all hover:brightness-110"
                style={{
                  background: `linear-gradient(135deg, ${primary}28, ${secondary}22)`,
                  borderColor: `${primary}66`,
                }}
              >
                <Download size={13} style={{ color: primary }} />
                Download
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
