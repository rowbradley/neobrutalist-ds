"use client";

import { useState } from "react";
import { X, Sparkles } from "lucide-react";

interface AnnouncementBannerProps {
  message: string;
  link?: { label: string; href: string };
  onDismiss?: () => void;
}

export function AnnouncementBanner({ message, link, onDismiss }: AnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      style={{
        background: "var(--color-navy)",
        color: "var(--color-text-inverse)",
        padding: "var(--space-3) var(--space-6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-3)",
        fontFamily: "var(--font-heading)",
        fontSize: "var(--text-sm)",
        fontWeight: 500,
        position: "relative",
      }}
    >
      <Sparkles size={14} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
      <span>{message}</span>
      {link && (
        <span
          style={{
            fontWeight: 700,
            textDecoration: "underline",
            cursor: "pointer",
            color: "var(--color-accent)",
          }}
        >
          {link.label}
        </span>
      )}
      <button
        onClick={() => { setDismissed(true); onDismiss?.(); }}
        style={{
          position: "absolute",
          right: "var(--space-4)",
          background: "none",
          border: "none",
          color: "var(--color-text-inverse)",
          cursor: "pointer",
          padding: "var(--space-1)",
          opacity: 0.6,
          display: "flex",
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
}
