"use client";

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Section({ title, description, children }: SectionProps) {
  return (
    <section style={{ marginBottom: "var(--space-12)" }}>
      <h3
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-2xl)",
          marginBottom: description ? "var(--space-2)" : "var(--space-6)",
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontSize: "var(--text-md)",
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-6)",
            maxWidth: "640px",
          }}
        >
          {description}
        </p>
      )}
      {children}
    </section>
  );
}
