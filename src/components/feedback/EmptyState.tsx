"use client";

import { type ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-16) var(--space-8)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          border: "var(--border-width) solid var(--color-border-light)",
          background: "var(--color-bg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text-secondary)",
          marginBottom: "var(--space-4)",
        }}
      >
        {icon || <Inbox size={24} />}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 600,
          fontSize: "var(--text-lg)",
          marginBottom: "var(--space-2)",
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontSize: "var(--text-md)",
            color: "var(--color-text-secondary)",
            maxWidth: "360px",
            lineHeight: 1.5,
            marginBottom: action ? "var(--space-5)" : undefined,
          }}
        >
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
