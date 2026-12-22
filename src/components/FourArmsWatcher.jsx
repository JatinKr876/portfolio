import React from "react";
import { motion } from "framer-motion";

/**
 * Animated cartoon Ben 10 Four Arms character for the 2-second Certificates loader.
 */
export default function FourArmsWatcher({ dimensionName = "Vault of Credentials" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.35 }}
      className="relative flex flex-col items-center justify-center px-6 text-center"
    >
      {/* Ambient Omnitrix Green + Red Glow */}
      <div
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,0.55) 0%, rgba(220,38,38,0.45) 55%, transparent 75%)",
        }}
      />

      {/* Speech Bubble */}
      <motion.div
        initial={{ scale: 0, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 16 }}
        className="relative mb-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white text-[#0B0D14] font-display font-extrabold text-sm sm:text-lg tracking-wider shadow-[0_12px_32px_rgba(0,0,0,0.55)] border-[3px] border-[#0B0D14]"
      >
        <span>I AM WATCHING YOU 🤨</span>
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-r-[3px] border-b-[3px] border-[#0B0D14] rotate-45" />
      </motion.div>

      {/* Cartoon Four Arms SVG */}
      <motion.div
        initial={{ y: 90, scale: 0.65, opacity: 0 }}
        animate={{ y: [90, -10, 0], scale: 1, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <motion.svg
          width="210"
          height="210"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.7))",
          }}
        >
          {/* Upper Left Arm (pointing/flexing) */}
          <motion.g
            animate={{ rotate: [0, -6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "72px", originY: "92px" }}
          >
            <path
              d="M 74 88 Q 34 62 20 82 Q 12 96 34 106 L 68 104 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Black Gauntlet Fist */}
            <rect
              x="14"
              y="78"
              width="24"
              height="24"
              rx="8"
              fill="#18181B"
              stroke="#111827"
              strokeWidth="3"
            />
          </motion.g>

          {/* Upper Right Arm */}
          <motion.g
            animate={{ rotate: [0, 6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "148px", originY: "92px" }}
          >
            <path
              d="M 146 88 Q 186 62 200 82 Q 208 96 186 106 L 152 104 Z"
              fill="#DC2626"
              stroke="#111827"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <rect
              x="182"
              y="78"
              width="24"
              height="24"
              rx="8"
              fill="#18181B"
              stroke="#111827"
              strokeWidth="3"
            />
          </motion.g>

          {/* Lower Left Arm (crossed/ready) */}
          <path
            d="M 76 120 Q 38 128 30 150 Q 28 164 48 162 L 78 140 Z"
            fill="#B91C1C"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect
            x="24"
            y="144"
            width="22"
            height="20"
            rx="7"
            fill="#18181B"
            stroke="#111827"
            strokeWidth="3"
          />

          {/* Lower Right Arm */}
          <path
            d="M 144 120 Q 182 128 190 150 Q 192 164 172 162 L 142 140 Z"
            fill="#B91C1C"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect
            x="174"
            y="144"
            width="22"
            height="20"
            rx="7"
            fill="#18181B"
            stroke="#111827"
            strokeWidth="3"
          />

          {/* Muscular Torso (Ben 10 White & Black Shirt) */}
          <path
            d="M 68 82 L 152 82 L 142 166 L 78 166 Z"
            fill="#F4F4F5"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Iconic Center Black Stripe */}
          <rect x="102" y="82" width="16" height="84" fill="#18181B" />
          {/* Black Shoulder Pads */}
          <path
            d="M 68 82 L 94 82 L 84 104 L 64 100 Z"
            fill="#18181B"
          />
          <path
            d="M 152 82 L 126 82 L 136 104 L 156 100 Z"
            fill="#18181B"
          />

          {/* Omnitrix Badge on Chest */}
          <circle
            cx="110"
            cy="112"
            r="11"
            fill="#18181B"
            stroke="#E4E4E7"
            strokeWidth="2.5"
          />
          <polygon points="103,106 117,106 110,112" fill="#22C55E" />
          <polygon points="103,118 117,118 110,112" fill="#22C55E" />

          {/* Head */}
          <rect
            x="84"
            y="34"
            width="52"
            height="54"
            rx="22"
            fill="#DC2626"
            stroke="#111827"
            strokeWidth="3.5"
          />
          {/* Forehead Black Stripe & Chin */}
          <rect x="106" y="34" width="8" height="22" fill="#18181B" />
          <path
            d="M 103 80 L 117 80 L 114 88 L 106 88 Z"
            fill="#18181B"
          />

          {/* 4 Iconic Yellow Eyes (Upper + Lower Pair) with Suspicious Eyebrow Tilt */}
          {/* Upper Eyes */}
          <motion.g
            animate={{ scaleY: [1, 0.75, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ originY: "52px" }}
          >
            <ellipse
              cx="96"
              cy="52"
              rx="6.5"
              ry="4.5"
              fill="#FACC15"
              stroke="#111827"
              strokeWidth="2"
              transform="rotate(10 96 52)"
            />
            <ellipse
              cx="124"
              cy="52"
              rx="6.5"
              ry="4.5"
              fill="#FACC15"
              stroke="#111827"
              strokeWidth="2"
              transform="rotate(-10 124 52)"
            />
            {/* Pupils */}
            <circle cx="97" cy="52" r="1.8" fill="#111827" />
            <circle cx="123" cy="52" r="1.8" fill="#111827" />
          </motion.g>

          {/* Lower Eyes */}
          <ellipse
            cx="97"
            cy="64"
            rx="5.2"
            ry="3.6"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="2"
          />
          <ellipse
            cx="123"
            cy="64"
            rx="5.2"
            ry="3.6"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="2"
          />
          <circle cx="98" cy="64" r="1.5" fill="#111827" />
          <circle cx="122" cy="64" r="1.5" fill="#111827" />

          {/* Smirk / Serious Mouth */}
          <path
            d="M 101 74 Q 110 71 119 75"
            stroke="#111827"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>

      <p className="text-[11px] tracking-[0.35em] uppercase text-[#22C55E] font-semibold mt-1 mb-3">
        OMNITRIX SECURITY • {dimensionName}
      </p>

      {/* 2-second loading bar */}
      <div className="w-48 sm:w-64 h-[3px] mx-auto rounded-full bg-white/15 overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.85, ease: "easeInOut" }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #DC2626, #22C55E, #FACC15)",
            boxShadow: "0 0 12px rgba(34,197,94,0.8)",
          }}
        />
      </div>
    </motion.div>
  );
}
