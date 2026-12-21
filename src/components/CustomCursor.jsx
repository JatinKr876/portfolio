import React, { useEffect, useState, useRef } from "react";

/**
 * Custom animated emoji cursor for desktop (pointer: fine).
 * Automatically disabled on touch devices.
 */
export default function CustomCursor({ currentEmoji = "🚀" }) {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isProjectHover, setIsProjectHover] = useState(false);
  const [sparks, setSparks] = useState([]);

  const cursorRef = useRef(null);
  const glowRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      target.current = { x, y };
      pos.current = { x, y };

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      const el = e.target;
      const interactive = el.closest("a, button, input, textarea, [data-magnetic]");
      const projectCard = el.closest("[data-project-card]");
      setIsHovering(Boolean(interactive));
      setIsProjectHover(Boolean(projectCard));
    };

    const onClick = (e) => {
      const id = Date.now() + Math.random();
      setSparks((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, 450);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onClick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle glowing aura */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full pointer-events-none z-[9998] transition-transform duration-150"
        style={{
          background:
            "radial-gradient(circle, rgba(255,138,36,0.28) 0%, rgba(255,138,36,0) 70%)",
        }}
      />

      {/* Emoji Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -ml-3 -mt-3 pointer-events-none z-[9999] select-none transition-transform duration-75"
      >
        <span
          className={`inline-block transition-transform duration-200 ${
            isProjectHover
              ? "scale-150"
              : isHovering
              ? "scale-125"
              : "scale-100"
          }`}
          style={{ fontSize: "20px", filter: "drop-shadow(0 0 8px rgba(255,138,36,0.5))" }}
        >
          {currentEmoji}
        </span>
      </div>

      {/* Click Spark Bursts */}
      {sparks.map((s) => (
        <div
          key={s.id}
          className="fixed pointer-events-none z-[9997] -ml-4 -mt-4 w-8 h-8 rounded-full border border-[#FF8A24] animate-ping"
          style={{ left: s.x, top: s.y }}
        />
      ))}
    </>
  );
}
