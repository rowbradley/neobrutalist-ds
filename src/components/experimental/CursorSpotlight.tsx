"use client";

import { useState, useRef, type ReactNode, type MouseEvent } from "react";

interface CursorSpotlightProps {
  children: ReactNode;
  radius?: number;
  overlayColor?: string;
}

export function CursorSpotlight({
  children,
  radius = 120,
  overlayColor = "rgba(10, 22, 40, 0.92)",
}: CursorSpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -999, y: -999 });
  const [active, setActive] = useState(false);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "var(--border-radius)",
        cursor: "none",
      }}
    >
      {/* Hidden content */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>

      {/* Overlay with spotlight cutout */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background: active
            ? `radial-gradient(circle ${radius}px at ${pos.x}px ${pos.y}px, transparent 0%, ${overlayColor} 100%)`
            : overlayColor,
          transition: active ? "none" : "background 0.3s ease",
        }}
      />

      {/* Spotlight ring */}
      {active && (
        <div
          style={{
            position: "absolute",
            left: pos.x - radius,
            top: pos.y - radius,
            width: radius * 2,
            height: radius * 2,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.1)",
            zIndex: 3,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
