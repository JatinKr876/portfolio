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

export default function ContactSection() {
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
      const response = await fetch(
        "https://formsubmit.co/ajax/jatiniitdelhi45@yahoo.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            _subject: `New Portfolio Query from ${formData.name.trim()}`,
            _replyto: formData.email.trim(),
            _template: "table",
          }),
        }
      );

      const data = await response.json();
      if (!response.ok || (data.success !== true && data.success !== "true")) {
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
          accentColor="#FF8A24"
          secondaryColor="#D6A64F"
          as="h1"
          className="max-w-3xl"
        />
        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl mt-4 leading-relaxed">
          Whether it&apos;s an interesting project, collaboration, internship
          opportunity, or just a conversation about technology, I&apos;d love to
          connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 space-y-5"
        >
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
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#FF8A24] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors"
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
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#FF8A24] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors"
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
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#FF8A24] focus:outline-none text-sm text-white placeholder:text-white/25 transition-colors resize-none"
            />
          </div>

          <button
            data-magnetic
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF8A24] to-[#D6A64F] text-[#080808] font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase shadow-[0_0_25px_rgba(255,138,36,0.35)] hover:shadow-[0_0_40px_rgba(255,138,36,0.6)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 rounded-2xl p-6 sm:p-8 glass-panel border border-white/10 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-[#D6A64F] mb-6">
              CONNECT ACROSS DIMENSIONS
            </h3>
            <div className="space-y-3">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.name] || Mail;
                const hasHref = Boolean(item.href && item.href !== "");
                return hasHref ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.name === "Email" ? undefined : "_blank"}
                    rel={item.name === "Email" ? undefined : "noreferrer"}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#FF8A24]/50 hover:bg-white/[0.06] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        size={18}
                        className="text-[#A1A1AA] group-hover:text-[#FF8A24] transition-colors"
                      />
                      <span className="text-sm font-medium text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#A1A1AA] group-hover:text-white">
                      ↗
                    </span>
                  </a>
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
