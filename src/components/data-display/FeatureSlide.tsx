"use client";

import { Button } from "@/components/primitives/Button";
import { ArrowRight } from "lucide-react";

interface FeatureSlideProps {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  bgColor?: string;
}

export function FeatureSlide({
  eyebrow,
  title,
  description,
  cta,
  bgColor = "var(--color-navy)",
}: FeatureSlideProps) {
  return (
    <div
      style={{
        background: bgColor,
        borderRadius: "var(--border-radius-lg)",
        border: "var(--border-width) solid var(--color-border)",
        boxShadow: "var(--shadow)",
        padding: "var(--space-10) var(--space-8)",
        color: "var(--color-text-inverse)",
        position: "relative",
        overflow: "hidden",
        maxWidth: "700px",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 600,
          fontSize: "var(--text-xs)",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "var(--color-accent)",
          marginBottom: "var(--space-3)",
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-3xl)",
          lineHeight: 1.2,
          marginBottom: "var(--space-4)",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontSize: "var(--text-md)",
          lineHeight: 1.6,
          opacity: 0.85,
          maxWidth: "480px",
          marginBottom: "var(--space-6)",
        }}
      >
        {description}
      </p>
      <Button
        icon={<ArrowRight size={16} />}
        style={{
          background: "var(--color-accent)",
          color: "var(--color-text-inverse)",
          borderColor: "var(--color-text-inverse)",
        }}
      >
        {cta}
      </Button>
    </div>
  );
}
