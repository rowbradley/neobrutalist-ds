"use client";

import { useState, useEffect } from "react";

interface TypewriterLine {
  text: string;
  delay: number;
  personality?: boolean;
}

interface TypewriterLinesProps {
  lines: TypewriterLine[];
}

export function TypewriterLines({ lines }: TypewriterLinesProps) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    lines.forEach((line, i) => {
      timers.push(setTimeout(() => setVisible(i + 1), line.delay));
    });
    return () => timers.forEach(clearTimeout);
  }, [lines]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
      }}
    >
      {lines.slice(0, visible).map((line, i) => (
        <p
          key={i}
          style={{
            fontFamily: line.personality ? "var(--font-body)" : "var(--font-heading)",
            fontWeight: line.personality ? 400 : 500,
            fontSize: "var(--text-base)",
            color: i === visible - 1 ? "var(--color-text)" : "var(--color-text-secondary)",
            fontStyle: line.personality ? "italic" : "normal",
            animation: "fadeSlideIn 0.4s ease forwards",
            opacity: 0,
            transition: "color var(--transition-base)",
          }}
        >
          {line.text}
          {i === visible - 1 && (
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "14px",
                background: "var(--color-accent)",
                marginLeft: "2px",
                verticalAlign: "text-bottom",
                animation: "pulse 1s ease-in-out infinite",
              }}
            />
          )}
        </p>
      ))}
    </div>
  );
}
