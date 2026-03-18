"use client";

interface CategoryLayoutProps {
  title: string;
  description: string;
  tags?: string[];
  children: React.ReactNode;
}

export function CategoryLayout({
  title,
  description,
  tags,
  children,
}: CategoryLayoutProps) {
  return (
    <div style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-8) var(--space-6)" }}>
      <div style={{ marginBottom: "var(--space-10)" }}>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: "var(--text-4xl)",
            marginBottom: "var(--space-3)",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: "var(--text-lg)",
            color: "var(--color-text-secondary)",
            maxWidth: "640px",
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>
        {tags && tags.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: "var(--space-2)",
              marginTop: "var(--space-4)",
              flexWrap: "wrap",
            }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-xs)",
                  padding: "var(--space-1) var(--space-3)",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius)",
                  background: "var(--color-bg)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
