"use client";

import { useId, type ReactNode } from "react";

interface GlitchTextProps {
  children: ReactNode;
  intensity?: "subtle" | "medium" | "heavy";
}

const intensityMap = {
  subtle: { offset: "1px", duration: "3s" },
  medium: { offset: "2px", duration: "2s" },
  heavy: { offset: "4px", duration: "1s" },
};

export function GlitchText({ children, intensity = "medium" }: GlitchTextProps) {
  const { offset, duration } = intensityMap[intensity];
  const reactId = useId();
  const id = `glitch-${reactId.replace(/:/g, "")}`;

  return (
    <span
      className={`nb-glitch-${id}`}
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      {children}
      <style>{`
        .nb-glitch-${id} {
          position: relative;
        }
        .nb-glitch-${id}::before,
        .nb-glitch-${id}::after {
          content: '${typeof children === "string" ? children.replace(/'/g, "\\'") : ""}';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          pointer-events: none;
        }
        .nb-glitch-${id}::before {
          color: var(--color-accent);
          z-index: -1;
        }
        .nb-glitch-${id}::after {
          color: var(--color-secondary);
          z-index: -1;
        }
        .nb-glitch-${id}:hover::before {
          opacity: 0.8;
          animation: glitchBefore-${id} ${duration} steps(2) infinite;
        }
        .nb-glitch-${id}:hover::after {
          opacity: 0.8;
          animation: glitchAfter-${id} ${duration} steps(2) infinite;
        }
        @keyframes glitchBefore-${id} {
          0% { clip-path: inset(20% 0 60% 0); transform: translate(-${offset}, ${offset}); }
          25% { clip-path: inset(60% 0 10% 0); transform: translate(${offset}, -${offset}); }
          50% { clip-path: inset(40% 0 30% 0); transform: translate(-${offset}, 0); }
          75% { clip-path: inset(10% 0 70% 0); transform: translate(0, ${offset}); }
          100% { clip-path: inset(80% 0 5% 0); transform: translate(${offset}, -${offset}); }
        }
        @keyframes glitchAfter-${id} {
          0% { clip-path: inset(70% 0 5% 0); transform: translate(${offset}, ${offset}); }
          25% { clip-path: inset(5% 0 80% 0); transform: translate(-${offset}, 0); }
          50% { clip-path: inset(30% 0 50% 0); transform: translate(0, -${offset}); }
          75% { clip-path: inset(50% 0 20% 0); transform: translate(${offset}, ${offset}); }
          100% { clip-path: inset(15% 0 65% 0); transform: translate(-${offset}, -${offset}); }
        }
      `}</style>
    </span>
  );
}
