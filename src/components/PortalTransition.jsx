import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import DimensionalPortal from "./DimensionalPortal";
import FourArmsWatcher from "./FourArmsWatcher";

function MysticMandala({ primaryColor, secondaryColor }) {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div className="relative flex items-center justify-center w-[320px] h-[320px] sm:w-[400px] sm:h-[400px]">
      {/* Outer Rotating Rune Ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        initial={{ rotate: 0, scale: 0.4, opacity: 0 }}
        animate={{ rotate: 180, scale: 1.05, opacity: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          filter: `drop-shadow(0 0 14px ${primaryColor}) drop-shadow(0 0 28px ${secondaryColor}88)`,
        }}
      >
        <circle
          cx="200"
          cy="200"
          r="182"
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeDasharray="18 8 4 8"
        />
        <circle
          cx="200"
          cy="200"
          r="164"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="2"
        />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="20"
            x2="200"
            y2={deg % 30 === 0 ? "36" : "29"}
            stroke={deg % 30 === 0 ? secondaryColor : primaryColor}
            strokeWidth={deg % 30 === 0 ? "2.5" : "1.5"}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </motion.svg>

      {/* Counter-Rotating Octagram (Doctor Strange Sacred Geometry) */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        initial={{ rotate: 45, scale: 0.3, opacity: 0 }}
        animate={{ rotate: -135, scale: 1, opacity: 0.95 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          filter: `drop-shadow(0 0 12px ${primaryColor})`,
        }}
      >
        {/* Two nested rotated squares forming an 8-point mystic star */}
        <rect
          x="92"
          y="92"
          width="216"
          height="216"
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.5"
        />
        <rect
          x="92"
          y="92"
          width="216"
          height="216"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="2.5"
          transform="rotate(45 200 200)"
        />
        {/* Inner Octagon / Star Lines */}
        <polygon
          points="200,66 244,156 334,200 244,244 200,334 156,244 66,200 156,156"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.8"
          strokeOpacity="0.85"
        />
        <circle
          cx="200"
          cy="200"
          r="98"
          fill="none"
          stroke={primaryColor}
          strokeWidth="2"
          strokeDasharray="10 6"
        />
      </motion.svg>

      {/* Inner Fast-Spinning Core Ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        initial={{ rotate: 0, scale: 0.2, opacity: 0 }}
        animate={{ rotate: 270, scale: 1, opacity: 0.9 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <circle
          cx="200"
          cy="200"
          r="64"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </motion.svg>
    </div>
  );
}

/**
 * Dimensional gate transition overlay triggered when navigating between sections.
 * "About" uses a 2-second mystic rotating portal animation ("OPENING THE PORTAL").
 */
export default function PortalTransition({ activeTransition }) {
  const isAboutPortal = activeTransition?.id === "about";
  const isCertWatcher = activeTransition?.id === "certificates";
  const isLongTransition = isAboutPortal || isCertWatcher;
  const primary = activeTransition?.portalColor || "#FF8A24";
  const secondary = activeTransition?.secondaryColor || "#D6A64F";

  return (
    <AnimatePresence>
      {activeTransition && (
        <motion.div
          key={activeTransition.id + "-" + activeTransition.timestamp}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isLongTransition ? 0.35 : 0.25 }}
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center bg-[#060608]/90 backdrop-blur-md"
        >
          {isCertWatcher ? (
            <FourArmsWatcher dimensionName={activeTransition.dimensionName} />
          ) : (
            <>
              {/* Ambient Sparks Portal Behind */}
              <motion.div
                initial={{ scale: 0.3, opacity: 0, rotate: -30 }}
                animate={{
                  scale: isAboutPortal ? 1.15 : 1.5,
                  opacity: 1,
                  rotate: isAboutPortal ? 90 : 25,
                }}
                exit={{ scale: 2.2, opacity: 0 }}
                transition={{
                  duration: isAboutPortal ? 2 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center justify-center"
              >
                <DimensionalPortal
                  size={isAboutPortal ? 420 : 340}
                  primaryColor={primary}
                  secondaryColor={secondary}
                  intensity={isAboutPortal ? 1.4 : 1.1}
                  interactive={false}
                />
              </motion.div>

              {/* Rotating Mystic Mandala for About */}
              {isAboutPortal && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <MysticMandala primaryColor={primary} secondaryColor={secondary} />
                </div>
              )}

              {/* Label */}
              {isAboutPortal ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="absolute text-center px-6"
                >
                  <div className="flex flex-wrap justify-center items-center gap-x-[0.35em] mb-2">
                    {"OPENING THE PORTAL".split(" ").map((word, wIdx) => (
                      <span key={wIdx} className="inline-flex">
                        {word.split("").map((char, cIdx) => (
                          <motion.span
                            key={`${wIdx}-${cIdx}`}
                            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{
                              duration: 0.35,
                              delay: 0.12 + (wIdx * 6 + cIdx) * 0.035,
                            }}
                            className="text-lg sm:text-2xl md:text-3xl font-display font-bold tracking-[0.22em] text-transparent bg-clip-text"
                            style={{
                              backgroundImage: `linear-gradient(135deg, #FFFFFF, ${secondary}, ${primary})`,
                              filter: `drop-shadow(0 0 14px ${primary}99)`,
                            }}
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="text-[11px] tracking-[0.35em] uppercase text-white/75 mb-4"
                  >
                    {activeTransition.dimensionName}
                  </motion.p>

                  {/* 2-second mystic energy progress bar */}
                  <div className="w-48 sm:w-64 h-[2px] mx-auto rounded-full bg-white/15 overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.85, ease: "easeInOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${primary}, ${secondary}, #FFFFFF)`,
                        boxShadow: `0 0 12px ${primary}`,
                      }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute text-center"
                >
                  <p
                    className="text-[11px] tracking-[0.35em] uppercase font-medium mb-1"
                    style={{ color: primary }}
                  >
                    ENTERING DIMENSION
                  </p>
                  <p className="text-xl sm:text-2xl font-bold tracking-wider text-white">
                    {activeTransition.dimensionName}
                  </p>
                </motion.div>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
