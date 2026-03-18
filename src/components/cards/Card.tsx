"use client";

import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { PaletteColor } from "@/lib/tokens";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  accent?: boolean;
  color?: PaletteColor;
  padding?: string;
}

export function Card({
  children,
  interactive,
  accent,
  color,
  padding = "var(--space-6)",
  className,
  style,
  ...props
}: CardProps) {
  const borderColor = color
    ? `var(--color-${color})`
    : accent
      ? "var(--color-accent)"
      : "var(--color-border)";

  const shadowVar = color
    ? `var(--shadow-${color})`
    : accent
      ? "var(--shadow-accent)"
      : "var(--shadow)";

  const shadowLg = color
    ? `6px 6px 0px var(--color-${color})`
    : accent
      ? "6px 6px 0px var(--color-accent)"
      : "var(--shadow-lg)";

  const shadowSm = color
    ? `2px 2px 0px var(--color-${color})`
    : accent
      ? "2px 2px 0px var(--color-accent)"
      : "var(--shadow-sm)";

  return (
    <div
      className={cn("nb-card", className)}
      style={{
        background: "var(--color-surface)",
        border: `var(--border-width) solid ${borderColor}`,
        borderRadius: "var(--border-radius)",
        boxShadow: shadowVar,
        padding,
        cursor: interactive ? "pointer" : undefined,
        transition: interactive
          ? "transform var(--transition-fast), box-shadow var(--transition-fast)"
          : undefined,
        ...style,
      }}
      onMouseEnter={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = shadowLg;
            }
          : undefined
      }
      onMouseLeave={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = "translate(0, 0)";
              e.currentTarget.style.boxShadow = shadowVar;
            }
          : undefined
      }
      onMouseDown={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = "translate(2px, 2px)";
              e.currentTarget.style.boxShadow = shadowSm;
            }
          : undefined
      }
      onMouseUp={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = shadowLg;
            }
          : undefined
      }
      {...props}
    >
      {children}
    </div>
  );
}
