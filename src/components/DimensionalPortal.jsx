import React, { useEffect, useRef } from "react";

/**
 * Reusable Doctor Strange-inspired animated dimensional portal.
 * Renders rotating geometric rings, tangential flying sparks, and dynamic glow on Canvas.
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const baseRadius = size * 0.34;

    const sparks = Array.from({ length: Math.floor(55 * intensity) }, () => ({
      angle: Math.random() * Math.PI * 2,
      radiusOffset: (Math.random() - 0.5) * 18,
      speed: (0.015 + Math.random() * 0.03) * (Math.random() > 0.5 ? 1 : -1),
      length: 6 + Math.random() * 14,
      alpha: 0.4 + Math.random() * 0.6,
      life: Math.random(),
    }));

    let animId;
    let time = 0;

    const handleMouseMove = (e) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
      };
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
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
      ctx.stroke();

      // Geometric runes / ticks
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const r1 = radius - 6;
        const r2 = radius + 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      time += 0.016;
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
      sparks.forEach((s) => {
        s.angle += s.speed;
        s.life += 0.012;
        if (s.life > 1) s.life = 0;

        const r = baseRadius + s.radiusOffset + Math.sin(time * 3 + s.angle) * 3;
        const x1 = Math.cos(s.angle) * r;
        const y1 = Math.sin(s.angle) * r;

        // Tangent direction
        const tangentAngle = s.angle + (s.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
        const x2 = x1 + Math.cos(tangentAngle) * s.length;
        const y2 = y1 + Math.sin(tangentAngle) * s.length;

        ctx.strokeStyle = s.life > 0.5 ? primaryColor : secondaryColor;
        ctx.globalAlpha = s.alpha * (1 - Math.abs(s.life - 0.5) * 1.5);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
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
