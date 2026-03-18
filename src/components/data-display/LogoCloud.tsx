"use client";

import { MarqueeStrip } from "@/components/experimental/MarqueeStrip";

interface Logo {
  name: string;
}

interface LogoCloudProps {
  logos: Logo[];
  title?: string;
}

export function LogoCloud({ logos, title }: LogoCloudProps) {
  return (
    <div style={{ textAlign: "center" }}>
      {title && (
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-xs)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-4)",
          }}
        >
          {title}
        </p>
      )}
      <div
        style={{
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--border-radius)",
          overflow: "hidden",
          background: "var(--color-surface)",
        }}
      >
        <MarqueeStrip speed={25} pauseOnHover>
          {logos.map((logo) => (
            <span
              key={logo.name}
              style={{
                padding: "var(--space-4) var(--space-8)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-md)",
                color: "var(--color-text-secondary)",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              {logo.name}
            </span>
          ))}
        </MarqueeStrip>
      </div>
    </div>
  );
}
