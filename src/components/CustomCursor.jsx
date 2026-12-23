import React, { useEffect, useState, useRef } from "react";

/**
 * Custom animated emoji cursor for desktop (pointer: fine).
 * Automatically disabled on touch devices.
 * Uses direct DOM transforms + rAF for 0 React re-renders on mousemove.
 */
export default function CustomCursor({ currentEmoji = "🚀" }) {
  const [enabled] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: fine)").matches
      : false
  );

  const cursorRef = useRef(null);
  const glowRef = useRef(null);
  const emojiSpanRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    let rafId = null;
    let latestX = -100;
    let latestY = -100;
    let lastScale = "scale(1)";

    const applyTransform = () => {
      rafId = null;
      const t = `translate3d(${latestX}px, ${latestY}px, 0)`;
      if (cursorRef.current) {
        cursorRef.current.style.transform = t;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = t;
      }
    };

    const onMouseMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(applyTransform);
      }

      if (emojiSpanRef.current && e.target instanceof Element) {
        const isProjectCard = Boolean(e.target.closest("[data-project-card]"));
        const isInteractive =
          !isProjectCard &&
          Boolean(e.target.closest("a, button, input, textarea, [data-magnetic]"));
        const nextScale = isProjectCard
          ? "scale(1.5)"
          : isInteractive
          ? "scale(1.25)"
          : "scale(1)";

        if (nextScale !== lastScale) {
          lastScale = nextScale;
          emojiSpanRef.current.style.transform = nextScale;
        }
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle glowing aura */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full pointer-events-none z-[9998] will-change-transform"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
          background:
            "radial-gradient(circle, rgba(255,138,36,0.28) 0%, rgba(255,138,36,0) 70%)",
        }}
      />

      {/* Emoji Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -ml-3 -mt-3 pointer-events-none z-[9999] select-none will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <span
          ref={emojiSpanRef}
          className="inline-block transition-transform duration-150"
          style={{
            fontSize: "20px",
            textShadow: "0 0 8px rgba(255,138,36,0.5)",
          }}
        >
          {currentEmoji}
        </span>
      </div>
    </>
  );
}
