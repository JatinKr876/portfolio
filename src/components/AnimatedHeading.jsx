import React from "react";
import { motion } from "framer-motion";

/**
 * Dynamic heading that animates smoothly on both scroll down and scroll up.
 */
export default function AnimatedHeading({
  eyebrow,
  title,
  accentColor = "#FF8A24",
  secondaryColor = "#D6A64F",
  as = "h2",
  className = "",
}) {
  const Tag = as;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-xs tracking-[0.3em] uppercase font-medium mb-3"
          style={{ color: accentColor }}
        >
          {eyebrow}
        </motion.p>
      )}
      <Tag className="text-3xl sm:text-5xl font-bold tracking-tight">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: `linear-gradient(120deg, var(--heading-base, #FFFFFF) 0%, var(--heading-base, #FFFFFF) 55%, ${accentColor} 80%, ${secondaryColor} 100%)`,
          }}
        >
          {title}
        </span>
      </Tag>
    </motion.div>
  );
}
