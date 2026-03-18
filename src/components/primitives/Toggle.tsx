"use client";

import { useState } from "react";

interface ToggleProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ label, checked: controlledChecked, onChange, disabled }: ToggleProps) {
  const [internalChecked, setInternalChecked] = useState(false);
  const isChecked = controlledChecked ?? internalChecked;

  const handleToggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-3)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        onClick={handleToggle}
        disabled={disabled}
        style={{
          width: "44px",
          height: "24px",
          borderRadius: "12px",
          border: "var(--border-width) solid var(--color-border)",
          background: isChecked ? "var(--color-accent)" : "var(--color-bg)",
          position: "relative",
          cursor: "inherit",
          transition: "background var(--transition-fast)",
          flexShrink: 0,
          padding: 0,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: isChecked ? "22px" : "2px",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            background: "var(--color-surface)",
            border: "var(--border-width) solid var(--color-border)",
            transition: "left var(--transition-fast)",
          }}
        />
      </button>
      {label && (
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 500,
            fontSize: "var(--text-md)",
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}
