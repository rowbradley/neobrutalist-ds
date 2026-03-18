"use client";

import { type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: readonly string[] | { value: string; label: string }[];
  placeholder?: string;
  error?: string;
}

export function Select({
  label,
  options,
  placeholder = "Select...",
  error,
  className,
  style,
  ...props
}: SelectProps) {
  return (
    <div style={{ marginBottom: "var(--space-4)" }}>
      {label && (
        <label
          style={{
            display: "block",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-md)",
            marginBottom: "var(--space-2)",
            color: "var(--color-text)",
          }}
        >
          {label}
        </label>
      )}
      <select
        className={cn("nb-select", className)}
        style={{
          width: "100%",
          padding: "var(--space-3) var(--space-4)",
          fontFamily: "var(--font-body)",
          fontSize: "var(--text-md)",
          border: `var(--border-width) solid ${error ? "var(--color-error)" : "var(--color-border)"}`,
          borderRadius: "var(--border-radius)",
          background: "var(--color-surface)",
          color: "var(--color-text)",
          cursor: "pointer",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231A1A1A' d='M2 4l4 4 4-4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          paddingRight: "var(--space-10)",
          outline: "none",
          transition: "border-color var(--transition-fast), box-shadow var(--transition-fast)",
          boxSizing: "border-box",
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--color-accent)";
          e.currentTarget.style.boxShadow = "var(--shadow-accent)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? "var(--color-error)" : "var(--color-border)";
          e.currentTarget.style.boxShadow = "none";
        }}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => {
          const value = typeof opt === "string" ? opt : opt.value;
          const optLabel = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={value} value={value}>
              {optLabel}
            </option>
          );
        })}
      </select>
      {error && (
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--text-sm)",
            color: "var(--color-error)",
            marginTop: "var(--space-1)",
            fontWeight: 500,
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
