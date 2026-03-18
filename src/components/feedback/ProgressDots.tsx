"use client";

interface ProgressDotsProps {
  steps: number;
  current: number; // 0-indexed
}

export function ProgressDots({ steps, current }: ProgressDotsProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
      {Array.from({ length: steps }).map((_, i) => {
        const isActive = i === current;
        const isCompleted = i < current;
        return (
          <div
            key={i}
            style={{
              width: isActive ? "12px" : "8px",
              height: isActive ? "12px" : "8px",
              borderRadius: "50%",
              background: isActive
                ? "var(--color-accent)"
                : isCompleted
                  ? "var(--color-accent)"
                  : "var(--color-border-light)",
              border: isActive ? "var(--border-width) solid var(--color-border)" : "none",
              transition: "all var(--transition-fast)",
              animation: isActive ? "dotPulse 1.5s ease-in-out infinite" : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
