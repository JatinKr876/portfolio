import React, { useEffect, useRef } from "react";

/**
 * Reusable Doctor Strange-inspired animated dimensional portal.
 * Optimized: batched canvas paths, cached bounding rect, IntersectionObserver + visibility pause.
 */
export default function DimensionalPortal({
  size = 380,
  primaryColor = "#FF8A24",
  secondaryColor = "#D6A64F",
  intensity = 1,
  interactive = true,
  className = "",
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const baseRadius = size * 0.34;

    const sparks = Array.from({ length: Math.floor(42 * intensity) }, () => ({
      angle: Math.random() * Math.PI * 2,
      radiusOffset: (Math.random() - 0.5) * 18,
      speed: (0.015 + Math.random() * 0.03) * (Math.random() > 0.5 ? 1 : -1),
      length: 6 + Math.random() * 14,
      alpha: 0.4 + Math.random() * 0.6,
      life: Math.random(),
    }));

    let animId = null;
    let time = 0;
    let isVisible = true;
    let isHidden = document.hidden;

    // Cache rect to avoid layout reflow on every mousemove
    let cachedRect = canvas.getBoundingClientRect();
    const updateRect = () => {
      cachedRect = canvas.getBoundingClientRect();
    };

    const handleMouseMove = (e) => {
      if (!interactive || !cachedRect.width) return;
      mouseRef.current = {
        x: ((e.clientX - cachedRect.left) / cachedRect.width - 0.5) * 18,
        y: ((e.clientY - cachedRect.top) / cachedRect.height - 0.5) * 18,
      };
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("resize", updateRect, { passive: true });
      window.addEventListener("scroll", updateRect, { passive: true });
    }

    const drawMandalaRing = (radius, segments, rotation, color, alpha, lineWidth) => {
      ctx.save();
      ctx.translate(cx + mouseRef.current.x * 0.35, cy + mouseRef.current.y * 0.35);
      ctx.rotate(rotation);
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = lineWidth;

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);

      // Batch all geometric rune ticks into one path
      const r1 = radius - 6;
      const r2 = radius + 6;
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        ctx.moveTo(cos * r1, sin * r1);
        ctx.lineTo(cos * r2, sin * r2);
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = () => {
      if (!prefersReducedMotion) {
        time += 0.016;
      }
      ctx.clearRect(0, 0, size, size);

      const offsetX = cx + mouseRef.current.x * 0.35;
      const offsetY = cy + mouseRef.current.y * 0.35;

      // Ambient portal core glow
      const grad = ctx.createRadialGradient(
        offsetX,
        offsetY,
        baseRadius * 0.2,
        offsetX,
        offsetY,
        baseRadius * 1.45
      );
      grad.addColorStop(0, "rgba(8, 8, 8, 0.0)");
      grad.addColorStop(0.65, `${primaryColor}22`);
      grad.addColorStop(0.82, `${secondaryColor}33`);
      grad.addColorStop(1, "rgba(8, 8, 8, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(offsetX, offsetY, baseRadius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Rotating geometric rings
      drawMandalaRing(baseRadius * 0.92, 24, time * 0.45, primaryColor, 0.55, 1.5);
      drawMandalaRing(baseRadius * 1.02, 36, -time * 0.65, secondaryColor, 0.7, 1.8);
      drawMandalaRing(baseRadius * 1.1, 12, time * 0.25, primaryColor, 0.35, 1);

      // Tangential flying sparks
      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.lineWidth = 1.6;
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        if (!prefersReducedMotion) {
          s.angle += s.speed;
          s.life += 0.012;
          if (s.life > 1) s.life = 0;
        }

        const r = baseRadius + s.radiusOffset + Math.sin(time * 3 + s.angle) * 3;
        const x1 = Math.cos(s.angle) * r;
        const y1 = Math.sin(s.angle) * r;

        const tangentAngle = s.angle + (s.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
        const x2 = x1 + Math.cos(tangentAngle) * s.length;
        const y2 = y1 + Math.sin(tangentAngle) * s.length;

        ctx.strokeStyle = s.life > 0.5 ? primaryColor : secondaryColor;
        ctx.globalAlpha = s.alpha * (1 - Math.abs(s.life - 0.5) * 1.5);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      if (isHidden || !isVisible) {
        animId = null;
        return;
      }
      drawFrame();
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !isHidden && !animId && !prefersReducedMotion) {
          animId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && isVisible && !animId && !prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("resize", updateRect);
        window.removeEventListener("scroll", updateRect);
      }
    };
  }, [size, primaryColor, secondaryColor, intensity, interactive]);

  return (
    <div
      className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        className="block"
      />
    </div>
  );
}
