"use client";

import { type ReactNode } from "react";

interface GridProps {
  cols?: 1 | 2 | 3 | 4;
  gap?: string;
  children: ReactNode;
}

export function Grid({ cols = 3, gap = "var(--space-4)", children }: GridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap,
      }}
    >
      {children}
    </div>
  );
}
