"use client";

import { X } from "lucide-react";

interface ChipProps {
  children: React.ReactNode;
  onRemove?: () => void;
  color?: string;
}

export function Chip({ children, onRemove, color }: ChipProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-1)",
        padding: "var(--space-1) var(--space-3)",
        fontFamily: "var(--font-heading)",
        fontWeight: 500,
        fontSize: "var(--text-sm)",
        border: `var(--border-width) solid ${color || "var(--color-border)"}`,
        borderRadius: "var(--border-radius)",
        background: "var(--color-surface)",
        color: color || "var(--color-text)",
        transition: "background var(--transition-fast)",
      }}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          type="button"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0",
            display: "flex",
            alignItems: "center",
            color: "inherit",
            opacity: 0.6,
            transition: "opacity var(--transition-fast)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = "0.6"; }}
          aria-label="Remove"
        >
          <X size={12} strokeWidth={3} />
        </button>
      )}
    </span>
  );
}
