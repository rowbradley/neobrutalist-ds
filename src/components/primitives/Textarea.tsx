"use client";

import { type TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, style, ...props }, ref) => {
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
        <textarea
          ref={ref}
          className={cn("nb-textarea", className)}
          style={{
            width: "100%",
            padding: "var(--space-3) var(--space-4)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-md)",
            border: `var(--border-width) solid ${error ? "var(--color-error)" : "var(--color-border)"}`,
            borderRadius: "var(--border-radius)",
            background: "var(--color-surface)",
            color: "var(--color-text)",
            outline: "none",
            resize: "vertical",
            minHeight: "100px",
            transition: "border-color var(--transition-fast), box-shadow var(--transition-fast)",
            boxSizing: "border-box",
            lineHeight: 1.6,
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
        />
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
);

Textarea.displayName = "Textarea";
