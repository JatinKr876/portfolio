import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Award, FileUp, Trash2, FileText } from "lucide-react";
import { PUBLIC_CERTIFICATES } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

const STORAGE_KEY = "jatin_certificates";

export default function CertificatesSection() {
  const [localCerts, setLocalCerts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(localCerts));
    } catch {
      // Ignore storage quota errors
    }
  }, [localCerts]);

  const certs = [...PUBLIC_CERTIFICATES, ...localCerts];

  const handleUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setLocalCerts((prev) => [
          {
            id: Date.now() + Math.random(),
            src: reader.result,
            isImage: file.type.startsWith("image/"),
            title: title.trim() || file.name.replace(/\.[^/.]+$/, ""),
            issuer: issuer.trim() || "Verified Credential",
            date: new Date().toLocaleDateString(),
            isLocal: true,
          },
          ...prev,
        ]);
      };
      reader.readAsDataURL(file);
    });

    setTitle("");
    setIssuer("");
    e.target.value = "";
  };

  const handleRemove = (id) => {
    setLocalCerts((prev) => prev.filter((c) => c.id !== id));
  };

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
          Upload and showcase your technical certificates, virtual internship
          completions, and hackathon credentials.
        </p>
      </div>

      {/* Upload Bar */}
      <div className="rounded-2xl p-6 glass-panel border border-white/10 mb-10 flex flex-col md:flex-row items-stretch md:items-center gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Certificate Title (e.g. AWS Generative AI)"
          className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D6A64F] focus:outline-none text-sm text-white placeholder:text-white/30"
        />
        <input
          type="text"
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          placeholder="Issuer (e.g. AWS / Google)"
          className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D6A64F] focus:outline-none text-sm text-white placeholder:text-white/30"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          multiple
          onChange={handleUpload}
          className="hidden"
        />
        <button
          data-magnetic
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D6A64F] to-[#FF8A24] text-[#080808] font-display font-bold text-xs tracking-[0.15em] uppercase hover:scale-[1.02] transition-transform shrink-0"
        >
          <FileUp size={16} />
          UPLOAD CERTIFICATE
        </button>
      </div>

      {/* Certificates Grid */}
      {certs.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-2xl border border-dashed border-white/15 hover:border-[#D6A64F]/50 glass-panel p-14 text-center transition-colors"
        >
          <Award size={40} className="mx-auto text-[#D6A64F] mb-3 opacity-80" />
          <p className="text-base font-medium text-white">
            No certificates uploaded yet
          </p>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Click here or use &ldquo;UPLOAD CERTIFICATE&rdquo; to add an image
            or PDF certificate.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="group rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-[#D6A64F]/50 transition-all flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#111111] flex items-center justify-center overflow-hidden border-b border-white/10">
                {cert.isImage ? (
                  <img
                    src={cert.src}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-[#D6A64F]">
                    <FileText size={40} />
                    <span className="text-xs tracking-widest uppercase">
                      PDF Document
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#D6A64F] font-semibold">
                    {cert.issuer}
                  </p>
                  <h3 className="text-base font-bold text-white mt-1 truncate">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">{cert.date}</p>
                </div>
                <button
                  onClick={() => handleRemove(cert.id)}
                  aria-label="Remove certificate"
                  className="p-2 rounded-lg text-[#A1A1AA] hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
