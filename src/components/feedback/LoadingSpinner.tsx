"use client";

interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md";
}

export function LoadingSpinner({ message = "Loading...", size = "md" }: LoadingSpinnerProps) {
  const blockSize = size === "sm" ? "12px" : "16px";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: size === "sm" ? "var(--space-6)" : "var(--space-16) var(--space-8)",
        gap: "var(--space-4)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-2)" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: blockSize,
              height: blockSize,
              border: "var(--border-width) solid var(--color-border)",
              borderRadius: "2px",
              background: "var(--color-accent)",
              animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
      {message && (
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 500,
            fontSize: size === "sm" ? "var(--text-sm)" : "var(--text-md)",
            color: "var(--color-text-secondary)",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
