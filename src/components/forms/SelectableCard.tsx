"use client";

import { useState, type ReactNode } from "react";
import { Check } from "lucide-react";

interface SelectableOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

interface SelectableCardProps {
  options: SelectableOption[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  mode?: "single" | "multi";
}

export function SelectableCard({
  options,
  value,
  onChange,
  mode = "single",
}: SelectableCardProps) {
  const [internal, setInternal] = useState<string | string[]>(mode === "multi" ? [] : "");
  const selected = value ?? internal;

  const isSelected = (v: string) =>
    mode === "multi" ? (selected as string[]).includes(v) : selected === v;

  const handleClick = (v: string) => {
    let next: string | string[];
    if (mode === "multi") {
      const arr = selected as string[];
      next = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
    } else {
      next = selected === v ? "" : v;
    }
    setInternal(next);
    onChange?.(next);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", width: "100%" }}>
      {options.map((opt) => {
        const active = isSelected(opt.value);
        const isSingle = mode === "single";

        return (
          <button
            key={opt.value}
            onClick={() => handleClick(opt.value)}
            type="button"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              width: "100%",
              padding: "var(--space-4) var(--space-5)",
              background: active && isSingle ? "var(--color-accent)" : "var(--color-surface)",
              color: active && isSingle ? "var(--color-text-inverse)" : "var(--color-text)",
              border: `var(--border-width) solid ${
                active
                  ? isSingle
                    ? "var(--color-border)"
                    : "var(--color-success)"
                  : "var(--color-border)"
              }`,
              borderRadius: "var(--border-radius)",
              boxShadow: active
                ? isSingle
                  ? "var(--shadow-accent)"
                  : "var(--shadow-green)"
                : "var(--shadow-sm)",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "var(--font-heading)",
              transition: "transform var(--transition-fast), box-shadow var(--transition-fast), background var(--transition-fast)",
            }}
            onMouseEnter={(e) => {
              if (!active) {
                e.currentTarget.style.transform = "translate(-1px, -1px)";
                e.currentTarget.style.boxShadow = "var(--shadow)";
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                e.currentTarget.style.transform = "translate(0, 0)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
              }
            }}
          >
            {opt.icon && (
              <span style={{ display: "flex", flexShrink: 0, opacity: active && isSingle ? 1 : 0.7 }}>
                {opt.icon}
              </span>
            )}
            <div style={{ flex: 1 }}>
              <span style={{ fontWeight: 600, fontSize: "var(--text-md)", display: "block" }}>
                {opt.label}
              </span>
              {opt.description && (
                <span
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: 400,
                    opacity: 0.75,
                    marginTop: "2px",
                    display: "block",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {opt.description}
                </span>
              )}
            </div>
            {mode === "multi" && active && (
              <span
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  background: "var(--color-success)",
                  color: "var(--color-text-inverse)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: "var(--border-width) solid var(--color-border)",
                }}
              >
                <Check size={14} strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
