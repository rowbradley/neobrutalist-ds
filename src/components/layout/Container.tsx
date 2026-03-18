"use client";

import { type ReactNode } from "react";

interface ContainerProps {
  size?: "sm" | "md" | "lg" | "xl";
  children: ReactNode;
}

const maxWidths = { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" };

export function Container({ size = "lg", children }: ContainerProps) {
  return (
    <div
      style={{
        maxWidth: maxWidths[size],
        margin: "0 auto",
        padding: "0 var(--space-6)",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}
