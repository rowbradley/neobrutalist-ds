"use client";

interface ProgressRingProps {
  value: number; // 0-100
  size?: number;
  color?: string;
  strokeWidth?: number;
  showLabel?: boolean;
}

export function ProgressRing({
  value,
  size = 48,
  color = "var(--color-accent)",
  strokeWidth = 3,
  showLabel = true,
}: ProgressRingProps) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference;

  return (
    <div style={{ position: "relative", width: size, height: size, display: "inline-flex" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border-light)"
          strokeWidth={strokeWidth}
        />
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset var(--transition-base)" }}
        />
      </svg>
      {showLabel && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: size < 48 ? "var(--text-xs)" : "var(--text-sm)",
            color: "var(--color-text)",
          }}
        >
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
}
