"use client";

import { Badge } from "@/components/primitives/Badge";

interface ArticleCardProps {
  title: string;
  date: string;
  excerpt: string;
  image?: string;
  href?: string;
  featured?: boolean;
}

export function ArticleCard({ title, date, excerpt, image, featured }: ArticleCardProps) {
  return (
    <article
      style={{
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translate(-1px, -1px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translate(0, 0)";
        e.currentTarget.style.boxShadow = "var(--shadow)";
      }}
    >
      {/* Image area */}
      <div
        style={{
          height: featured ? "200px" : "140px",
          background: image
            ? `url(${image}) center/cover`
            : "linear-gradient(135deg, var(--color-navy) 0%, var(--color-secondary-dark) 100%)",
          borderBottom: "var(--border-width) solid var(--color-border)",
        }}
      />
      {/* Content */}
      <div style={{ padding: "var(--space-5)" }}>
        <Badge size="sm" variant="outline" color="var(--color-secondary)">
          {date}
        </Badge>
        <h3
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: featured ? "var(--text-xl)" : "var(--text-md)",
            lineHeight: 1.3,
            marginTop: "var(--space-3)",
            marginBottom: "var(--space-2)",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "var(--text-base)",
            color: "var(--color-text-secondary)",
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: featured ? 3 : 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {excerpt}
        </p>
      </div>
    </article>
  );
}
