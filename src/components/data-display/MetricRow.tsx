"use client";

import { type ReactNode } from "react";

interface MetricRowProps {
  label: string;
  value: string | number;
  change?: string;
  icon?: ReactNode;
}

export function MetricRow({ label, value, change, icon }: MetricRowProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        padding: "var(--space-3) var(--space-4)",
        borderBottom: "1px solid var(--color-border-light)",
        transition: "background var(--transition-fast)",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-bg)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
    >
      {icon && (
        <span style={{ color: "var(--color-text-secondary)", display: "flex", flexShrink: 0 }}>
          {icon}
        </span>
      )}
      <span
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 500,
          fontSize: "var(--text-md)",
          color: "var(--color-text-secondary)",
          flex: 1,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-md)",
        }}
      >
        {value}
      </span>
      {change && (
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-xs)",
            padding: "2px var(--space-2)",
            borderRadius: "var(--border-radius-sm)",
            background: change.startsWith("+")
              ? "rgba(45, 159, 111, 0.1)"
              : change.startsWith("-")
                ? "rgba(246, 91, 102, 0.1)"
                : "var(--color-bg)",
            color: change.startsWith("+")
              ? "var(--color-success)"
              : change.startsWith("-")
                ? "var(--color-error)"
                : "var(--color-text-secondary)",
          }}
        >
          {change}
        </span>
      )}
    </div>
  );
}
