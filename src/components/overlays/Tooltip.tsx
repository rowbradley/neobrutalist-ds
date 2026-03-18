"use client";

import { useState, type ReactNode } from "react";

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom";
}

export function Tooltip({ content, children, position = "top" }: TooltipProps) {
  const [show, setShow] = useState(false);

  const tooltipStyle: React.CSSProperties = {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    ...(position === "top" ? { bottom: "calc(100% + 8px)" } : { top: "calc(100% + 8px)" }),
    background: "var(--color-border)",
    color: "var(--color-text-inverse)",
    fontFamily: "var(--font-body)",
    fontWeight: 400,
    fontSize: "var(--text-sm)",
    lineHeight: 1.4,
    padding: "var(--space-2) var(--space-3)",
    borderRadius: "var(--border-radius-sm)",
    whiteSpace: "nowrap",
    maxWidth: "240px",
    zIndex: 60,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    animation: "fadeSlideIn 0.15s ease forwards",
    pointerEvents: "none",
  };

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && <span style={tooltipStyle}>{content}</span>}
    </span>
  );
}
