"use client";

interface SectionDividerProps {
  label?: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  if (!label) {
    return <hr style={{ border: "none", borderTop: "1px solid var(--color-border-light)", margin: "var(--space-8) 0" }} />;
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        margin: "var(--space-8) 0",
      }}
    >
      <div style={{ flex: 1, height: "1px", background: "var(--color-border-light)" }} />
      <span
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-xs)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--color-text-secondary)",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <div style={{ flex: 1, height: "1px", background: "var(--color-border-light)" }} />
    </div>
  );
}
