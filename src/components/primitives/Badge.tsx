"use client";

import { cn } from "@/lib/cn";

export type BadgeVariant = "default" | "accent" | "success" | "warning" | "outline";
export type BadgeSize = "sm" | "md";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  color?: string;
  bg?: string;
  className?: string;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    background: "var(--color-bg)",
    color: "var(--color-text)",
    borderColor: "var(--color-border)",
  },
  accent: {
    background: "var(--color-accent)",
    color: "var(--color-text-inverse)",
    borderColor: "var(--color-border)",
  },
  success: {
    background: "var(--color-success)",
    color: "var(--color-text-inverse)",
    borderColor: "var(--color-border)",
  },
  warning: {
    background: "var(--color-warning)",
    color: "var(--color-text)",
    borderColor: "var(--color-border)",
  },
  outline: {
    background: "transparent",
    color: "var(--color-text)",
    borderColor: "var(--color-border)",
  },
};

const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
  sm: { fontSize: "var(--text-xs)", padding: "2px var(--space-2)" },
  md: { fontSize: "var(--text-sm)", padding: "var(--space-1) var(--space-3)" },
};

export function Badge({
  children,
  variant = "default",
  size = "md",
  color,
  bg,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn("nb-badge", className)}
      style={{
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        border: "var(--border-width) solid",
        borderRadius: "var(--border-radius)",
        display: "inline-block",
        lineHeight: 1.4,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...(bg ? { background: bg } : {}),
        ...(color ? { color } : {}),
      }}
    >
      {children}
    </span>
  );
}
