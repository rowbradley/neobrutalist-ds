"use client";

import { type ReactNode, type CSSProperties } from "react";

interface StackProps {
  direction?: "vertical" | "horizontal";
  gap?: string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  children: ReactNode;
  wrap?: boolean;
}

export function Stack({
  direction = "vertical",
  gap = "var(--space-4)",
  align,
  justify,
  children,
  wrap,
}: StackProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction === "horizontal" ? "row" : "column",
        gap,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? "wrap" : undefined,
      }}
    >
      {children}
    </div>
  );
}
