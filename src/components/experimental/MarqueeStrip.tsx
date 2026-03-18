"use client";

import { Children, type ReactNode } from "react";

interface MarqueeStripProps {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
}

export function MarqueeStrip({
  children,
  speed = 20,
  direction = "left",
  pauseOnHover = true,
}: MarqueeStripProps) {
  const animDir = direction === "left" ? "marqueeLeft" : "marqueeRight";
  const items = Children.toArray(children);

  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
        position: "relative",
      }}
      className={pauseOnHover ? "nb-marquee-hover" : undefined}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: `${animDir} ${speed}s linear infinite`,
        }}
      >
        <div style={{ display: "flex", flexShrink: 0 }}>{items}</div>
        <div style={{ display: "flex", flexShrink: 0 }} aria-hidden="true">{items}</div>
      </div>
      <style>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .nb-marquee-hover:hover > div {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
