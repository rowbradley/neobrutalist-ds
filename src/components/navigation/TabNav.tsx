"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface TabNavItem {
  label: string;
  value: string;
}

interface TabNavProps {
  items: TabNavItem[];
  value?: string;
  onChange?: (value: string) => void;
  variant?: "underline" | "pill";
}

export function TabNav({ items, value, onChange, variant = "underline" }: TabNavProps) {
  const [internal, setInternal] = useState(items[0]?.value ?? "");
  const active = value ?? internal;

  const handleClick = (v: string) => {
    setInternal(v);
    onChange?.(v);
  };

  if (variant === "pill") {
    return (
      <div
        style={{
          display: "inline-flex",
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--border-radius)",
          overflow: "hidden",
          background: "var(--color-bg)",
        }}
      >
        {items.map((item) => {
          const isActive = item.value === active;
          return (
            <button
              key={item.value}
              onClick={() => handleClick(item.value)}
              className={cn("nb-tab-pill")}
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "var(--text-sm)",
                padding: "var(--space-2) var(--space-5)",
                background: isActive ? "var(--color-accent)" : "transparent",
                color: isActive ? "var(--color-text-inverse)" : "var(--color-text-secondary)",
                border: "none",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
                borderRight: "1px solid var(--color-border-light)",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "var(--space-5)",
        borderBottom: "2px solid var(--color-border-light)",
      }}
    >
      {items.map((item) => {
        const isActive = item.value === active;
        return (
          <button
            key={item.value}
            onClick={() => handleClick(item.value)}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 600,
              fontSize: "var(--text-md)",
              padding: "var(--space-2) 0 var(--space-3)",
              background: "none",
              border: "none",
              borderBottom: isActive ? "2px solid var(--color-accent)" : "2px solid transparent",
              marginBottom: "-2px",
              color: isActive ? "var(--color-text)" : "var(--color-text-secondary)",
              cursor: "pointer",
              transition: "color var(--transition-fast), border-color var(--transition-fast)",
              whiteSpace: "nowrap",
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
