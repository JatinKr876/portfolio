import React, { useEffect, useRef } from "react";

/**
 * Slow-speed 3D Space Traveling starfield + mystic nebula + mouse-responsive lighting.
 * Optimized for high FPS and smooth zooming.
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
    const ctx = canvas.getContext("2d", { alpha: true });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Cap DPR to 1.5 for crisp visuals without excessive pixel fill on zoom/HiDPI
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const isMobile = width < 768;
    const starCount = isMobile ? 65 : 130;
    const maxDepth = 1000;

    const stars = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * maxDepth,
      tint:
        Math.random() > 0.72
          ? primaryColor
          : Math.random() > 0.5
          ? secondaryColor
          : "#FFFFFF",
    }));

    let resizeTimer = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 120);
    };

    let mouseRaf = null;
    let pendingX = 0;
    let pendingY = 0;
    const onMouseMove = (e) => {
      if (isMobile || !lightRef.current) return;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!mouseRaf) {
        mouseRaf = requestAnimationFrame(() => {
          mouseRaf = null;
          if (lightRef.current) {
            lightRef.current.style.background = `radial-gradient(560px circle at ${pendingX}px ${pendingY}px, ${primaryColor}14, transparent 70%)`;
          }
        });
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    if (!isMobile) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    let animId = null;
    let isHidden = document.hidden;
    const speed = 0.85;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.z -= speed;
          if (star.z <= 1) {
            star.z = maxDepth;
            star.x = (Math.random() - 0.5) * width * 1.8;
            star.y = (Math.random() - 0.5) * height * 1.8;
          }
        }

        const k = 320 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        if (px >= -20 && px <= width + 20 && py >= -20 && py <= height + 20) {
          const depthRatio = 1 - star.z / maxDepth;
          const size = Math.max(0.7, depthRatio * 2.4);
          const alpha = Math.min(0.85, depthRatio * 0.95);

          // Only draw warp streak for closer stars
          if (depthRatio > 0.45 && !prefersReducedMotion) {
            const prevK = 320 / (star.z + speed * 4);
            const prevX = star.x * prevK + cx;
            const prevY = star.y * prevK + cy;

            ctx.strokeStyle = star.tint;
            ctx.globalAlpha = alpha * 0.5;
            ctx.lineWidth = size * 0.75;
            ctx.beginPath();
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(px, py);
            ctx.stroke();
          }

          ctx.fillStyle = star.tint;
          ctx.globalAlpha = alpha;
          ctx.fillRect(px - size * 0.5, py - size * 0.5, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const render = () => {
      if (isHidden) return;
      drawFrame();
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReducedMotion) {
        if (animId) cancelAnimationFrame(animId);
        animId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (mouseRaf) cancelAnimationFrame(mouseRaf);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [primaryColor, secondaryColor]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden contain-strict">
      {/* Subtle static grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Ambient theme nebula using soft radial gradient (no expensive CSS blur filter) */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-25 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse at center, ${primaryColor}55 0%, ${secondaryColor}22 40%, transparent 72%)`,
        }}
      />
      {/* Mouse-responsive ambient lighting */}
      <div ref={lightRef} className="absolute inset-0" />
      {/* Slow-speed 3D space travel starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Lightweight film grain */}
      <div className="absolute inset-0 film-grain" />
    </div>
  );
}
