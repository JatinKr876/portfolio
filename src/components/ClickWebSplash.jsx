import React, { useEffect, useState, useRef } from "react";

const WebSplashItem = React.memo(function WebSplashItem({ web }) {
  return (
    <div
      style={{
        left: web.x,
        top: web.y,
        "--web-rot": `${web.rotation}deg`,
      }}
      className="absolute w-14 h-14 animate-web-splash"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full overflow-visible"
      >
        {/* Radial Silk Strands */}
        <g stroke="rgba(255,255,255,0.88)" strokeWidth="1.4" strokeLinecap="round">
          <line x1="60" y1="60" x2="60" y2="6" />
          <line x1="60" y1="60" x2="98" y2="22" />
          <line x1="60" y1="60" x2="114" y2="60" />
          <line x1="60" y1="60" x2="98" y2="98" />
          <line x1="60" y1="60" x2="60" y2="114" />
          <line x1="60" y1="60" x2="22" y2="98" />
          <line x1="60" y1="60" x2="6" y2="60" />
          <line x1="60" y1="60" x2="22" y2="22" />
        </g>

        {/* Concentric Web Rings (Curved Silk) */}
        <g fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.15">
          <path d="M 60 44 Q 65 50 71 49 Q 70 55 76 60 Q 70 65 71 71 Q 65 70 60 76 Q 55 70 49 71 Q 50 65 44 60 Q 50 55 49 49 Q 55 50 60 44 Z" />
          <path d="M 60 28 Q 70 39 83 37 Q 81 50 92 60 Q 81 70 83 83 Q 70 81 60 92 Q 50 81 37 83 Q 39 70 28 60 Q 39 50 37 37 Q 50 39 60 28 Z" />
          <path d="M 60 12 Q 76 28 94 26 Q 92 44 108 60 Q 92 76 94 94 Q 76 92 60 108 Q 44 92 26 94 Q 28 76 12 60 Q 28 44 26 26 Q 44 28 60 12 Z" />
        </g>

        {/* Center Web Impact Dot */}
        <circle cx="60" cy="60" r="2.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
});

/**
 * Shoots and sticks a lightweight GPU-composited spiderweb at every click position.
 */
export default function ClickWebSplash() {
  const [webs, setWebs] = useState([]);
  const timersRef = useRef([]);

  useEffect(() => {
    const handleClick = (e) => {
      const id = Date.now() + Math.random();
      const rotation = Math.round((Math.random() - 0.5) * 50);

      setWebs((prev) => [
        ...prev.slice(-3),
        { id, x: e.clientX, y: e.clientY, rotation },
      ]);

      const timer = setTimeout(() => {
        setWebs((prev) => prev.filter((w) => w.id !== id));
      }, 950);
      timersRef.current.push(timer);
    };

    window.addEventListener("pointerdown", handleClick, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleClick);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[95] pointer-events-none overflow-hidden select-none"
    >
      {webs.map((web) => (
        <WebSplashItem key={web.id} web={web} />
      ))}
    </div>
  );
}
