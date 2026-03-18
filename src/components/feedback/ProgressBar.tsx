"use client";

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  showLabel?: boolean;
  indeterminate?: boolean;
}

export function ProgressBar({
  value,
  color = "var(--color-accent)",
  showLabel,
  indeterminate,
}: ProgressBarProps) {
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          height: "12px",
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--border-radius-sm)",
          background: "var(--color-bg)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            width: indeterminate ? "40%" : `${Math.min(100, Math.max(0, value))}%`,
            background: color,
            borderRadius: "inherit",
            transition: indeterminate ? "none" : "width var(--transition-base)",
            animation: indeterminate ? "indeterminate 1.5s ease-in-out infinite" : undefined,
          }}
        />
      </div>
      {showLabel && !indeterminate && (
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-xs)",
            color: "var(--color-text-secondary)",
            marginTop: "var(--space-1)",
            textAlign: "right",
          }}
        >
          {Math.round(value)}%
        </p>
      )}
      <style>{`
        @keyframes indeterminate {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
}
