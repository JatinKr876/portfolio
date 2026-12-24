import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Globe, Code2, Share2, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SOCIAL_LINKS } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

const SOCIAL_ICONS = {
  Email: Mail,
  LinkedIn: Globe,
  GitHub: Code2,
  Instagram: Share2,
};

export default function ContactSection({ activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c278173b-0f34-4ad8-b35c-8ed639593a95",
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `New Portfolio Query from ${formData.name.trim()}`,
          from_name: "Jatin's Portfolio",
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not send message. Please try again.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-32 pb-24 sm:pb-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="mb-14">
        <AnimatedHeading
          eyebrow="06 // SIGNAL NEXUS"
          title="HAVE AN IDEA? LET'S BUILD SOMETHING."
          accentColor={primary}
          secondaryColor={secondary}
          as="h1"
          className="max-w-3xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl mt-4 leading-relaxed"
        >
          Whether it&apos;s an interesting project, collaboration, internship
          opportunity, or just a conversation about technology, I&apos;d love to
          connect.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -28, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 relative overflow-hidden rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 space-y-5"
        >
          <div
            className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
            style={{
              background: `linear-gradient(90deg, transparent, ${primary}, ${secondary}, transparent)`,
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Jatin Kumar"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[var(--theme-primary)] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                Your Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="jatinkr876@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[var(--theme-primary)] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
              Message
            </label>
            <textarea
              rows={5}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Tell me about your idea, project, or opportunity..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[var(--theme-primary)] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors resize-none"
            />
          </div>

          <button
            data-magnetic
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-[#080808] font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            style={{
              background: `linear-gradient(90deg, ${primary}, ${secondary})`,
              boxShadow: `0 0 25px ${primary}55`,
            }}
          >
            {submitting ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                SENDING...
              </>
            ) : (
              <>
                <Send size={15} />
                START A CONVERSATION ↗
              </>
            )}
          </button>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-red-400 pt-2"
            >
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-emerald-400 pt-2"
            >
              <CheckCircle2 size={18} />
              <span>
                Message received! Thank you for reaching out to Jatin&apos;s
                Universe.
              </span>
            </motion.div>
          )}
        </motion.form>

        {/* Social Links Panel */}
        <motion.div
          initial={{ opacity: 0, x: 28, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative overflow-hidden rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 flex flex-col justify-between"
        >
          <div
            className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
            style={{
              background: `linear-gradient(90deg, transparent, ${secondary}, ${primary}, transparent)`,
            }}
          />

          <div>
            <h3
              className="text-xs font-bold tracking-[0.25em] uppercase mb-6"
              style={{ color: primary }}
            >
              CONNECT ACROSS DIMENSIONS
            </h3>
            <div className="space-y-3">
              {SOCIAL_LINKS.map((item, idx) => {
                const Icon = SOCIAL_ICONS[item.name] || Mail;
                const hasHref = Boolean(item.href && item.href !== "");
                return hasHref ? (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[var(--theme-primary)] hover:bg-white/[0.06] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        size={18}
                        className="text-[#A1A1AA] group-hover:text-[var(--theme-primary)] transition-colors"
                      />
                      <span className="text-sm font-medium text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#A1A1AA] group-hover:text-white">
                      ↗
                    </span>
                  </motion.a>
                ) : (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/10 text-[#A1A1AA]"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-[11px] tracking-wider uppercase opacity-60">
                      Link Soon
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#A1A1AA] mt-8 pt-6 border-t border-white/10">
            Based in Ghaziabad, India • Open to internships, hackathons &amp;
            collaborations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
