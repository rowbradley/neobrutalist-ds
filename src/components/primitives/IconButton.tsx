"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost";
  label: string;
}

const sizeMap = {
  sm: { box: "28px", iconSize: "14px" },
  md: { box: "36px", iconSize: "18px" },
  lg: { box: "44px", iconSize: "22px" },
};

export function IconButton({
  icon,
  size = "md",
  variant = "default",
  label,
  className,
  disabled,
  style,
  ...props
}: IconButtonProps) {
  const s = sizeMap[size];
  const isGhost = variant === "ghost";

  return (
    <button
      className={cn("nb-icon-btn", className)}
      aria-label={label}
      disabled={disabled}
      style={{
        width: s.box,
        height: s.box,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        border: isGhost ? "1px solid transparent" : "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius-sm)",
        background: isGhost ? "transparent" : "var(--color-surface)",
        color: "var(--color-text)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "all var(--transition-fast)",
        padding: 0,
        fontSize: s.iconSize,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (isGhost) {
          e.currentTarget.style.background = "var(--color-bg)";
          e.currentTarget.style.borderColor = "var(--color-border-light)";
        } else {
          e.currentTarget.style.transform = "translate(-1px, -1px)";
          e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        }
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        if (isGhost) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = "transparent";
        } else {
          e.currentTarget.style.transform = "translate(0, 0)";
          e.currentTarget.style.boxShadow = "none";
        }
      }}
      {...props}
    >
      {icon}
    </button>
  );
}
