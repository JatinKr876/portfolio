import React, { useEffect, useRef } from "react";

/**
 * Slow-speed 3D Space Traveling starfield + mystic nebula + mouse-responsive lighting.
 * Adapts dynamically to the active theme colors.
 */
export default function CosmicBackground({
  primaryColor = "#FF8A24",
  secondaryColor = "#D6A64F",
}) {
  const canvasRef = useRef(null);
  const lightRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const starCount = isMobile ? 90 : 180;
    const maxDepth = 1000;

    const stars = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * maxDepth,
      tint: Math.random() > 0.72 ? primaryColor : Math.random() > 0.5 ? secondaryColor : "#FFFFFF",
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      if (lightRef.current && !isMobile) {
        lightRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, ${primaryColor}14, transparent 70%)`;
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let animId;
    const speed = 0.85; // Slow-speed space travel

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      stars.forEach((star) => {
        star.z -= speed;
        if (star.z <= 1) {
          star.z = maxDepth;
          star.x = (Math.random() - 0.5) * width * 1.8;
          star.y = (Math.random() - 0.5) * height * 1.8;
        }

        const k = 320 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        if (px >= -20 && px <= width + 20 && py >= -20 && py <= height + 20) {
          const size = Math.max(0.5, (1 - star.z / maxDepth) * 2.4);
          const alpha = Math.min(0.85, (1 - star.z / maxDepth) * 0.95);

          // Subtle warp streak for closer stars
          const prevK = 320 / (star.z + speed * 4);
          const prevX = star.x * prevK + cx;
          const prevY = star.y * prevK + cy;

          ctx.strokeStyle = star.tint;
          ctx.globalAlpha = alpha * 0.55;
          ctx.lineWidth = size * 0.8;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = star.tint;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(px, py, size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [primaryColor, secondaryColor]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Subtle animated grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Ambient theme nebula */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[140px] opacity-20 transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${primaryColor}, ${secondaryColor})` }}
      />
      {/* Mouse-responsive ambient lighting */}
      <div ref={lightRef} className="absolute inset-0 transition-opacity duration-300" />
      {/* Slow-speed 3D space travel starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Subtle film grain */}
      <div className="absolute inset-0 film-grain" />
    </div>
  );
}
