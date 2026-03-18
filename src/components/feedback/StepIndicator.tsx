"use client";

import { Check } from "lucide-react";

interface Step {
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  current: number; // 0-indexed
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: "100%" }}>
      {steps.map((step, i) => {
        const isCompleted = i < current;
        const isActive = i === current;
        const isLast = i === steps.length - 1;

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              flex: isLast ? "0 0 auto" : "1 1 0",
            }}
          >
            {/* Circle + Label */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  border: "var(--border-width) solid var(--color-border)",
                  background: isCompleted
                    ? "var(--color-accent)"
                    : isActive
                      ? "var(--color-surface)"
                      : "var(--color-bg)",
                  color: isCompleted
                    ? "var(--color-text-inverse)"
                    : isActive
                      ? "var(--color-accent)"
                      : "var(--color-text-secondary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "var(--text-sm)",
                  boxShadow: isActive ? "var(--shadow-sm)" : "none",
                  transition: "all var(--transition-base)",
                  flexShrink: 0,
                }}
              >
                {isCompleted ? <Check size={16} strokeWidth={3} /> : i + 1}
              </div>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: "var(--text-xs)",
                  color: isActive ? "var(--color-text)" : "var(--color-text-secondary)",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div
                style={{
                  flex: 1,
                  height: "2px",
                  background: isCompleted ? "var(--color-accent)" : "var(--color-border-light)",
                  margin: "0 var(--space-2)",
                  marginTop: "-20px",
                  transition: "background var(--transition-base)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
