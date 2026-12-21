import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/**
 * 3-second medium-speed Space Time-Travel stars animation.
 * Pure stars traveling in 3D space with no text.
 */
export default function CinematicIntro({ onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const colors = ["#FFFFFF", "#E2E8F0", "#38BDF8", "#D6A64F", "#FF8A24"];
    const stars = Array.from({ length: 240 }, () => ({
      x: (Math.random() - 0.5) * width * 1.6,
      y: (Math.random() - 0.5) * height * 1.6,
      z: Math.random() * 1000 + 40,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let animId;
    const speed = 13; // Medium-speed space time-travel

    const render = () => {
      ctx.fillStyle = "rgba(8, 8, 8, 0.28)";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      stars.forEach((s) => {
        const prevZ = s.z;
        s.z -= speed;
        if (s.z <= 1) {
          s.z = 1000;
          s.x = (Math.random() - 0.5) * width * 1.6;
          s.y = (Math.random() - 0.5) * height * 1.6;
          return;
        }

        const k = 320 / s.z;
        const pk = 320 / prevZ;
        const x1 = s.x * pk + cx;
        const y1 = s.y * pk + cy;
        const x2 = s.x * k + cx;
        const y2 = s.y * k + cy;

        const alpha = Math.min(1, (1 - s.z / 1000) * 1.1);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(0.8, (1 - s.z / 1000) * 2.6);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const timer = setTimeout(() => {
      sessionStorage.setItem("jatin_universe_intro_seen", "true");
      onComplete();
    }, 3000);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-[100] bg-[#080808] overflow-hidden pointer-events-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </motion.div>
  );
}
