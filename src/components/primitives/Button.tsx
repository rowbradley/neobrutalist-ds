"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  loading?: boolean;
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { fontSize: "var(--text-sm)", padding: "var(--space-2) var(--space-4)" },
  md: { fontSize: "var(--text-md)", padding: "var(--space-3) var(--space-6)" },
  lg: { fontSize: "var(--text-lg)", padding: "var(--space-4) var(--space-8)" },
};

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: "var(--color-accent)",
    color: "var(--color-text-inverse)",
    borderColor: "var(--color-border)",
  },
  secondary: {
    background: "var(--color-surface)",
    color: "var(--color-text)",
    borderColor: "var(--color-border)",
  },
  ghost: {
    background: "transparent",
    color: "var(--color-text)",
    borderColor: "transparent",
    boxShadow: "none",
  },
  destructive: {
    background: "var(--color-error)",
    color: "var(--color-text-inverse)",
    borderColor: "var(--color-border)",
  },
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  loading,
  className,
  disabled,
  children,
  style,
  ...props
}: ButtonProps) {
  const isGhost = variant === "ghost";

  return (
    <button
      className={cn("nb-btn", className)}
      disabled={disabled || loading}
      style={{
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        border: "var(--border-width) solid",
        borderRadius: "var(--border-radius)",
        boxShadow: isGhost ? "none" : "var(--shadow-sm)",
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
      onMouseEnter={(e) => {
        if (disabled || loading || isGhost) return;
        e.currentTarget.style.transform = "translate(-1px, -1px)";
        e.currentTarget.style.boxShadow = "var(--shadow)";
      }}
      onMouseLeave={(e) => {
        if (disabled || loading || isGhost) return;
        e.currentTarget.style.transform = "translate(0, 0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
      }}
      onMouseDown={(e) => {
        if (disabled || loading || isGhost) return;
        e.currentTarget.style.transform = "translate(2px, 2px)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onMouseUp={(e) => {
        if (disabled || loading || isGhost) return;
        e.currentTarget.style.transform = "translate(-1px, -1px)";
        e.currentTarget.style.boxShadow = "var(--shadow)";
      }}
      {...props}
    >
      {loading ? (
        <span
          style={{
            width: "14px",
            height: "14px",
            border: "2px solid currentColor",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.6s linear infinite",
            display: "inline-block",
          }}
        />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </button>
  );
}
