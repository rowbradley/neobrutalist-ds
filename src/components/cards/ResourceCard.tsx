"use client";

import { Button } from "@/components/primitives/Button";
import { Input } from "@/components/primitives/Input";
import { Download, ExternalLink } from "lucide-react";

interface ResourceCardProps {
  title: string;
  description: string;
  cta?: "Download" | "Read more";
  emailGate?: boolean;
}

export function ResourceCard({
  title,
  description,
  cta = "Download",
  emailGate = false,
}: ResourceCardProps) {
  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow)",
        padding: "var(--space-6)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
      }}
    >
      {/* Placeholder cover */}
      <div
        style={{
          height: "100px",
          background: "var(--color-bg)",
          border: "1px solid var(--color-border-light)",
          borderRadius: "var(--border-radius-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text-secondary)",
        }}
      >
        {cta === "Download" ? <Download size={24} /> : <ExternalLink size={24} />}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-lg)",
          lineHeight: 1.3,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "var(--text-base)",
          color: "var(--color-text-secondary)",
          lineHeight: 1.5,
          flex: 1,
        }}
      >
        {description}
      </p>
      {emailGate ? (
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <div style={{ flex: 1 }}>
            <Input placeholder="Email" style={{ marginBottom: 0 }} />
          </div>
          <Button size="sm">{cta}</Button>
        </div>
      ) : (
        <Button
          size="sm"
          variant={cta === "Read more" ? "secondary" : "primary"}
          icon={cta === "Download" ? <Download size={14} /> : <ExternalLink size={14} />}
        >
          {cta}
        </Button>
      )}
    </div>
  );
}
