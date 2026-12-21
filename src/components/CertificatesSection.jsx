import React from "react";
import { motion } from "framer-motion";
import { Award, FileText, ExternalLink, Download } from "lucide-react";
import { PUBLIC_CERTIFICATES } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="relative pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto min-h-screen"
    >
      <div className="mb-12">
        <AnimatedHeading
          eyebrow="05 // VAULT OF CREDENTIALS"
          title="MY CERTIFICATES."
          accentColor="#D6A64F"
          secondaryColor="#38BDF8"
          as="h1"
        />
        <p className="text-sm sm:text-base text-[#A1A1AA] mt-3 max-w-2xl">
          Verified technical certificates, virtual internship completions, and
          hackathon credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PUBLIC_CERTIFICATES.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-[#D6A64F]/50 transition-all flex flex-col justify-between"
          >
            <div className="p-6">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="p-3 rounded-xl bg-[#D6A64F]/15 text-[#D6A64F]">
                  <Award size={22} />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider uppercase text-[#A1A1AA]">
                  <FileText size={13} className="text-[#D6A64F]" />
                  PDF
                </span>
              </div>

              <p className="text-[11px] tracking-[0.2em] uppercase text-[#D6A64F] font-semibold">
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
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#D6A64F]/20 hover:bg-[#D6A64F]/30 border border-[#D6A64F]/40 text-white transition-colors"
              >
                <Download size={13} />
                Download
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
