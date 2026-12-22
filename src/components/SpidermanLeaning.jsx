import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Friendly Spider-Man that enters from the right, waves "Hello!",
 * leans casually against Jatin's profile photo card, and falls away on scroll.
 */
export default function SpidermanLeaning() {
  const [hasFallen, setHasFallen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 85) {
        setHasFallen(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {!hasFallen && (
        <motion.div
          key="spiderman-lean"
          initial={{ x: 380, opacity: 0, rotate: 8 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          exit={{
            y: 420,
            x: 30,
            rotate: 32,
            opacity: 0,
            transition: { duration: 0.75, ease: [0.55, 0.055, 0.675, 0.19] },
          }}
          transition={{
            type: "spring",
            stiffness: 85,
            damping: 14,
            delay: 0.35,
          }}
          className="hidden sm:block absolute -right-14 md:-right-16 bottom-2 z-30 pointer-events-none select-none"
        >
          {/* Speech Bubble: "Hello!" */}
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.85, type: "spring", stiffness: 260, damping: 16 }}
            className="relative -top-2 left-3 mb-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white text-[#0B0D14] font-display font-bold text-xs shadow-[0_8px_24px_rgba(0,0,0,0.45)] border-2 border-[#0B0D14]"
          >
            <span>Hello!</span>
            <motion.span
              animate={{ rotate: [0, 20, -10, 20, 0] }}
              transition={{ delay: 1.0, duration: 0.9, repeat: 2 }}
              className="inline-block origin-bottom"
            >
              👋
            </motion.span>
            {/* Speech bubble tail */}
            <span className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-r-2 border-b-2 border-[#0B0D14] rotate-45" />
          </motion.div>

          {/* Anime/Cartoon Spider-Man leaning left against the photo frame */}
          <svg
            width="108"
            height="172"
            viewBox="0 0 120 190"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter:
                "drop-shadow(0 12px 20px rgba(0,0,0,0.65)) drop-shadow(0 0 10px rgba(239,68,68,0.22))",
            }}
          >
            {/* Left Arm (resting/leaning against the photo card on the left) */}
            <path
              d="M 42 74 Q 20 82 14 96 Q 11 104 20 106 Q 28 106 34 94 L 46 86 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Hand gripping/resting on frame edge */}
            <circle
              cx="16"
              cy="101"
              r="6.5"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="2.2"
            />

            {/* Legs (casual crossed/leaning stance) */}
            {/* Back/Right Leg */}
            <path
              d="M 64 122 L 72 152 L 62 178 L 72 182 L 84 152 L 76 122 Z"
              fill="#1D4ED8"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Red Boot */}
            <path
              d="M 62 164 L 60 179 Q 66 184 76 182 L 78 166 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Front/Left Leg */}
            <path
              d="M 46 122 L 42 152 L 50 180 L 60 180 L 54 152 L 58 122 Z"
              fill="#2563EB"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Red Boot */}
            <path
              d="M 45 164 L 47 181 Q 54 185 62 181 L 58 164 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Torso (leaning slightly left toward photo) */}
            <path
              d="M 44 68 Q 58 64 74 70 L 76 124 Q 60 128 44 123 Z"
              fill="#1D4ED8"
              stroke="#111827"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Red Chest & Abs Center Panel */}
            <path
              d="M 48 68 Q 59 65 70 69 L 67 124 Q 59 127 51 124 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="2"
            />
            {/* Spider Chest Emblem */}
            <ellipse cx="59" cy="91" rx="3.2" ry="4.8" fill="#111827" />
            <path
              d="M 56 89 L 50 84 M 56 91 L 49 91 M 56 93 L 50 98 M 62 89 L 68 84 M 62 91 L 69 91 M 62 93 L 68 98"
              stroke="#111827"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Right Arm (Waving Hello!) */}
            <motion.g
              animate={{ rotate: [0, -18, 12, -16, 10, 0] }}
              transition={{
                delay: 0.9,
                duration: 1.4,
                repeat: 2,
                ease: "easeInOut",
              }}
              style={{ originX: "74px", originY: "74px" }}
            >
              <path
                d="M 73 72 Q 92 66 102 48 L 109 53 Q 98 76 75 83 Z"
                fill="#DC2626"
                stroke="#111827"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Waving Hand */}
              <circle
                cx="106"
                cy="47"
                r="7"
                fill="#DC2626"
                stroke="#111827"
                strokeWidth="2.2"
              />
            </motion.g>

            {/* Head */}
            <g transform="rotate(-6 58 46)">
              <ellipse
                cx="58"
                cy="46"
                rx="18"
                ry="21"
                fill="#DC2626"
                stroke="#111827"
                strokeWidth="2.5"
              />
              {/* Subtle Web Lines on Mask */}
              <path
                d="M 58 25 L 58 67 M 40 46 L 76 46 M 44 33 Q 58 40 72 33 M 43 56 Q 58 50 73 56"
                stroke="#7F1D1D"
                strokeWidth="1.1"
                strokeOpacity="0.65"
                fill="none"
              />
              {/* Expressive Spider-Man Eyes */}
              <path
                d="M 44 43 Q 49 36 55 43 Q 50 50 44 43 Z"
                fill="#FFFFFF"
                stroke="#111827"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M 61 43 Q 67 36 72 43 Q 66 50 61 43 Z"
                fill="#FFFFFF"
                stroke="#111827"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
