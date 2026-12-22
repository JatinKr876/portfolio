import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import spidermanImg from "../assets/spiderman-hang.png";

export default function SpidermanWebScroll({ activeTheme }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const [maxDrop, setMaxDrop] = useState(() =>
    typeof window !== "undefined" ? Math.max(240, window.innerHeight - 260) : 480
  );
  const [swingBoost, setSwingBoost] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      setMaxDrop(Math.max(240, window.innerHeight - 260));
    };
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  // Web stretches from ceiling (64px) down to bottom area as user scrolls
  const webLength = useTransform(smoothProgress, [0, 1], [64, maxDrop]);
  // Slight scroll-linked tilt for natural physics feel
  const scrollTilt = useTransform(smoothProgress, [0, 0.5, 1], [0, 3, -2]);

  const accent = activeTheme?.primary || "#FF8A24";

  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed top-0 right-4 lg:right-10 z-30 pointer-events-none select-none"
      style={{ width: "136px", height: "100vh" }}
    >
      {/* Ceiling Web Anchor */}
      <svg
        viewBox="0 0 140 70"
        className="absolute top-0 left-0 w-full h-[70px] overflow-visible"
        style={{ filter: `drop-shadow(0 0 8px ${accent}44)` }}
      >
        {/* Radial silk strands anchored to the ceiling */}
        <g stroke="rgba(255,255,255,0.45)" strokeWidth="1" fill="none">
          <line x1="74" y1="0" x2="10" y2="28" />
          <line x1="74" y1="0" x2="32" y2="46" />
          <line x1="74" y1="0" x2="116" y2="44" />
          <line x1="74" y1="0" x2="136" y2="22" />
          {/* Curved web rings */}
          <path d="M 30 19 Q 54 30 74 22 Q 94 30 118 17" strokeOpacity="0.6" />
          <path d="M 18 25 Q 48 44 74 34 Q 100 44 130 24" strokeOpacity="0.45" />
          <path d="M 46 12 Q 62 20 74 14 Q 86 20 102 11" strokeOpacity="0.7" />
        </g>
        {/* Anchor knot */}
        <circle cx="74" cy="2" r="2.5" fill="rgba(255,255,255,0.75)" />
      </svg>

      {/* Extending Vertical Web Line from Ceiling */}
      <motion.div
        style={{
          height: webLength,
          left: "73px",
        }}
        className="absolute top-0 w-[2px] origin-top"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.85), rgba(220,225,235,0.7))",
            boxShadow: `0 0 8px rgba(255,255,255,0.35), 0 0 12px ${accent}33`,
          }}
        />
      </motion.div>

      {/* Upside-Down Spider-Man hanging from the web */}
      <motion.div
        style={{
          top: webLength,
          rotate: scrollTilt,
          transformOrigin: "54.5% 0%",
        }}
        className="absolute left-0 w-full -mt-3"
      >
        <motion.div
          animate={{
            rotate: swingBoost ? [-8, 8, -5, 4, 0] : [-2.2, 2.2, -2.2],
            y: swingBoost ? [0, 8, -3, 0] : [0, 3, 0],
          }}
          transition={
            swingBoost
              ? { duration: 1.1, ease: "easeOut" }
              : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
          }
          onAnimationComplete={() => {
            if (swingBoost) setSwingBoost(0);
          }}
          onClick={() => setSwingBoost((prev) => prev + 1)}
          style={{ transformOrigin: "54.5% 4%" }}
          className="pointer-events-auto cursor-pointer group"
          title="Friendly Neighborhood Spider-Man"
        >
          <img
            src={spidermanImg}
            alt="Spider-Man hanging upside down from web"
            draggable={false}
            className="w-[136px] h-auto block transition-transform duration-300 group-hover:scale-105"
            style={{
              filter:
                "drop-shadow(0 14px 24px rgba(0,0,0,0.65)) drop-shadow(0 0 12px rgba(255,40,40,0.22))",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
