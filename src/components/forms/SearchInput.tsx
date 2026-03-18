"use client";

import { type InputHTMLAttributes, forwardRef } from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
  loading?: boolean;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ onClear, loading, value, style, ...props }, ref) => {
    const hasValue = value !== undefined && value !== "";

    return (
      <div style={{ position: "relative", width: "100%" }}>
        {/* Search icon */}
        <span
          style={{
            position: "absolute",
            left: "var(--space-3)",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            color: "var(--color-text-secondary)",
            pointerEvents: "none",
          }}
        >
          <Search size={16} />
        </span>

        <input
          ref={ref}
          type="search"
          value={value}
          style={{
            width: "100%",
            padding: "var(--space-3) var(--space-10) var(--space-3) var(--space-10)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-md)",
            border: "var(--border-width) solid var(--color-border)",
            borderRadius: "var(--border-radius)",
            background: "var(--color-surface)",
            color: "var(--color-text)",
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
            e.currentTarget.style.borderColor = "var(--color-border)";
            e.currentTarget.style.boxShadow = "none";
          }}
          {...props}
        />

        {/* Clear / Loading */}
        {(hasValue || loading) && (
          <span
            style={{
              position: "absolute",
              right: "var(--space-3)",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
            }}
          >
            {loading ? (
              <span
                style={{
                  width: "14px",
                  height: "14px",
                  border: "2px solid var(--color-border-light)",
                  borderTopColor: "var(--color-accent)",
                  borderRadius: "50%",
                  animation: "spin 0.6s linear infinite",
                }}
              />
            ) : onClear ? (
              <button
                type="button"
                onClick={onClear}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  display: "flex",
                  color: "var(--color-text-secondary)",
                }}
              >
                <X size={16} />
              </button>
            ) : null}
          </span>
        )}
      </div>
    );
  }
);

SearchInput.displayName = "SearchInput";
