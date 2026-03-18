"use client";

import { CheckCircle, AlertTriangle, AlertCircle, Info } from "lucide-react";

export type AlertVariant = "success" | "error" | "warning" | "info";

interface AlertProps {
  title?: string;
  children: React.ReactNode;
  variant?: AlertVariant;
}

const variantConfig: Record<AlertVariant, { icon: React.ReactNode; color: string }> = {
  success: { icon: <CheckCircle size={16} />, color: "var(--color-success)" },
  error: { icon: <AlertCircle size={16} />, color: "var(--color-error)" },
  warning: { icon: <AlertTriangle size={16} />, color: "var(--color-warning)" },
  info: { icon: <Info size={16} />, color: "var(--color-info)" },
};

export function Alert({ title, children, variant = "info" }: AlertProps) {
  const config = variantConfig[variant];

  return (
    <div
      style={{
        padding: "var(--space-4) var(--space-5)",
        border: "1px solid var(--color-border-light)",
        borderLeft: `4px solid ${config.color}`,
        borderRadius: "var(--border-radius)",
        background: "var(--color-surface)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
        <span style={{ color: config.color, flexShrink: 0, display: "flex", marginTop: "1px" }}>
          {config.icon}
        </span>
        <div>
          {title && (
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-sm)",
                color: "var(--color-text)",
                marginBottom: "var(--space-1)",
              }}
            >
              {title}
            </p>
          )}
          <div style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
