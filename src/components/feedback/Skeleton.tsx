"use client";

interface SkeletonProps {
  width?: string;
  height?: string;
  variant?: "text" | "card" | "circle" | "rect";
}

export function Skeleton({ width, height, variant = "rect" }: SkeletonProps) {
  const styles: Record<string, React.CSSProperties> = {
    text: {
      width: width || "100%",
      height: height || "14px",
      borderRadius: "4px",
    },
    card: {
      width: width || "100%",
      height: height || "120px",
      borderRadius: "var(--border-radius)",
      border: "var(--border-width) solid var(--color-border-light)",
    },
    circle: {
      width: width || "40px",
      height: height || "40px",
      borderRadius: "50%",
    },
    rect: {
      width: width || "100%",
      height: height || "40px",
      borderRadius: "var(--border-radius-sm)",
    },
  };

  return (
    <div
      style={{
        background: "var(--color-border-light)",
        animation: "pulse 1.5s ease-in-out infinite",
        ...styles[variant],
      }}
    />
  );
}

/** Pre-composed skeleton for a card with avatar, title, and body */
export function CardSkeleton() {
  return (
    <div
      style={{
        padding: "var(--space-5)",
        border: "var(--border-width) solid var(--color-border-light)",
        borderRadius: "var(--border-radius)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
        <Skeleton variant="circle" width="32px" height="32px" />
        <Skeleton variant="text" width="140px" />
      </div>
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="80%" />
      <Skeleton variant="text" width="60%" />
    </div>
  );
}
