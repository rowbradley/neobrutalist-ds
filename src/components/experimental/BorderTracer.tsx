"use client";

import { useId, type ReactNode } from "react";

interface BorderTracerProps {
  children: ReactNode;
  color?: string;
  speed?: number; // seconds per rotation
  active?: boolean;
  borderWidth?: number;
}

export function BorderTracer({
  children,
  color = "var(--color-accent)",
  speed = 3,
  active = true,
  borderWidth = 2,
}: BorderTracerProps) {
  const reactId = useId();
  const id = `tracer-${reactId.replace(/:/g, "")}`;

  return (
    <div className={`nb-${id}`} style={{ position: "relative", borderRadius: "var(--border-radius)" }}>
      {/* Animated border layer */}
      {active && (
        <div
          style={{
            position: "absolute",
            inset: `-${borderWidth}px`,
            borderRadius: "var(--border-radius)",
            background: `conic-gradient(from var(--trace-angle-${id}, 0deg), transparent 60%, ${color} 80%, transparent 100%)`,
            zIndex: 0,
            mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: `${borderWidth}px`,
          }}
        />
      )}
      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
      <style>{`
        @property --trace-angle-${id} {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }
        .nb-${id} {
          --trace-angle-${id}: 0deg;
          animation: traceRotate-${id} ${speed}s linear infinite;
        }
        @keyframes traceRotate-${id} {
          to { --trace-angle-${id}: 360deg; }
        }
      `}</style>
    </div>
  );
}
