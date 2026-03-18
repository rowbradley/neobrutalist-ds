"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface CheckboxOption {
  value: string;
  label: string;
}

interface CheckboxGroupProps {
  options: CheckboxOption[];
  values?: string[];
  onChange?: (values: string[]) => void;
  label?: string;
}

export function CheckboxGroup({ options, values, onChange, label }: CheckboxGroupProps) {
  const [internal, setInternal] = useState<string[]>([]);
  const selected = values ?? internal;

  const handleToggle = (v: string) => {
    const next = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
    setInternal(next);
    onChange?.(next);
  };

  return (
    <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
      {label && (
        <legend
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-md)",
            marginBottom: "var(--space-3)",
            color: "var(--color-text)",
          }}
        >
          {label}
        </legend>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        {options.map((opt) => {
          const active = selected.includes(opt.value);
          return (
            <label
              key={opt.value}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                cursor: "pointer",
                padding: "var(--space-2) var(--space-3)",
                borderRadius: "var(--border-radius-sm)",
                transition: "background var(--transition-fast)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-bg)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={active}
                onClick={() => handleToggle(opt.value)}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "4px",
                  border: "var(--border-width) solid var(--color-border)",
                  background: active ? "var(--color-accent)" : "var(--color-surface)",
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  color: "var(--color-text-inverse)",
                  transition: "background var(--transition-fast)",
                }}
              >
                {active && <Check size={14} strokeWidth={3} />}
              </button>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: active ? 600 : 500,
                  fontSize: "var(--text-md)",
                  color: active ? "var(--color-text)" : "var(--color-text-secondary)",
                }}
              >
                {opt.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
