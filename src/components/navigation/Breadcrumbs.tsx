"use client";

import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumbs"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-2)",
        fontFamily: "var(--font-heading)",
        fontSize: "var(--text-sm)",
      }}
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            {i > 0 && <ChevronRight size={12} color="var(--color-text-secondary)" />}
            {isLast ? (
              <span style={{ fontWeight: 600, color: "var(--color-text)" }}>{item.label}</span>
            ) : (
              <span
                style={{
                  fontWeight: 500,
                  color: "var(--color-text-secondary)",
                  cursor: item.href ? "pointer" : undefined,
                  transition: "color var(--transition-fast)",
                }}
                onMouseEnter={(e) => { if (item.href) e.currentTarget.style.color = "var(--color-text)"; }}
                onMouseLeave={(e) => { if (item.href) e.currentTarget.style.color = "var(--color-text-secondary)"; }}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
