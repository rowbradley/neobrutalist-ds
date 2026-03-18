"use client";

interface ComponentDemoProps {
  label?: string;
  children: React.ReactNode;
  bg?: "surface" | "muted";
}

export function ComponentDemo({ label, children, bg = "surface" }: ComponentDemoProps) {
  return (
    <div
      style={{
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        overflow: "hidden",
      }}
    >
      {label && (
        <div
          style={{
            padding: "var(--space-2) var(--space-4)",
            borderBottom: "1px solid var(--color-border-light)",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-sm)",
            color: "var(--color-text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          padding: "var(--space-6)",
          background: bg === "muted" ? "var(--color-bg)" : "var(--color-surface)",
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-4)",
          alignItems: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}
