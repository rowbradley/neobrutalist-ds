"use client";

import { Check } from "lucide-react";

interface TimelineItem {
  title: string;
  description?: string;
  date?: string;
  status: "completed" | "active" | "upcoming";
  color?: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        const dotColor =
          item.status === "completed"
            ? item.color || "var(--color-accent)"
            : item.status === "active"
              ? item.color || "var(--color-accent)"
              : "var(--color-border-light)";

        return (
          <div key={i} style={{ display: "flex", gap: "var(--space-4)", minHeight: isLast ? undefined : "80px" }}>
            {/* Dot + Line column */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "32px", flexShrink: 0 }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  border: "var(--border-width) solid var(--color-border)",
                  background: item.status === "completed" ? dotColor : "var(--color-surface)",
                  color: item.status === "completed" ? "var(--color-text-inverse)" : dotColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "var(--text-sm)",
                  boxShadow: item.status === "active" ? `2px 2px 0px ${dotColor}` : "none",
                  flexShrink: 0,
                }}
              >
                {item.status === "completed" ? <Check size={16} strokeWidth={3} /> : i + 1}
              </div>
              {!isLast && (
                <div
                  style={{
                    width: "2px",
                    flex: 1,
                    background: item.status === "completed" ? dotColor : "var(--color-border-light)",
                    marginTop: "var(--space-1)",
                    marginBottom: "var(--space-1)",
                  }}
                />
              )}
            </div>
            {/* Content */}
            <div style={{ paddingTop: "var(--space-1)", paddingBottom: "var(--space-5)" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-3)" }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: item.status === "active" ? 700 : 600,
                    fontSize: "var(--text-md)",
                    color: item.status === "upcoming" ? "var(--color-text-secondary)" : "var(--color-text)",
                  }}
                >
                  {item.title}
                </h4>
                {item.date && (
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-text-secondary)",
                      fontWeight: 500,
                    }}
                  >
                    {item.date}
                  </span>
                )}
              </div>
              {item.description && (
                <p
                  style={{
                    fontSize: "var(--text-base)",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.5,
                    marginTop: "var(--space-1)",
                  }}
                >
                  {item.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
