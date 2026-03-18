"use client";

import { Card } from "./Card";
import type { PaletteColor } from "@/lib/tokens";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  color?: PaletteColor;
}

export function StatCard({ label, value, change, color }: StatCardProps) {
  return (
    <Card color={color} padding="var(--space-5)">
      <p
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 600,
          fontSize: "var(--text-sm)",
          color: "var(--color-text-secondary)",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          marginBottom: "var(--space-2)",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-4xl)",
          lineHeight: 1.1,
        }}
      >
        {value}
      </p>
      {change && (
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 500,
            fontSize: "var(--text-sm)",
            color: change.startsWith("+") ? "var(--color-success)" : change.startsWith("-") ? "var(--color-error)" : "var(--color-text-secondary)",
            marginTop: "var(--space-2)",
          }}
        >
          {change}
        </p>
      )}
    </Card>
  );
}
