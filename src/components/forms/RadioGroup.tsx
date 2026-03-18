"use client";

import { useState } from "react";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  direction?: "vertical" | "horizontal";
  label?: string;
}

export function RadioGroup({ options, value, onChange, direction = "vertical", label }: RadioGroupProps) {
  const [internal, setInternal] = useState("");
  const selected = value ?? internal;

  const handleClick = (v: string) => {
    setInternal(v);
    onChange?.(v);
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
      <div
        style={{
          display: "flex",
          flexDirection: direction === "horizontal" ? "row" : "column",
          gap: direction === "horizontal" ? "var(--space-5)" : "var(--space-3)",
        }}
      >
        {options.map((opt) => {
          const active = opt.value === selected;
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
                role="radio"
                aria-checked={active}
                onClick={() => handleClick(opt.value)}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "var(--border-width) solid var(--color-border)",
                  background: "var(--color-surface)",
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {active && (
                  <span
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "var(--color-accent)",
                    }}
                  />
                )}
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
