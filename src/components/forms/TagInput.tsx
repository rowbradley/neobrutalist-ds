"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { Chip } from "@/components/primitives/Chip";

interface TagInputProps {
  label?: string;
  placeholder?: string;
  value?: string[];
  onChange?: (tags: string[]) => void;
}

export function TagInput({ label, placeholder = "Type and press Enter...", value, onChange }: TagInputProps) {
  const [internal, setInternal] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const tags = value ?? internal;

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed || tags.includes(trimmed)) return;
    const next = [...tags, trimmed];
    setInternal(next);
    onChange?.(next);
    setInput("");
  };

  const removeTag = (tag: string) => {
    const next = tags.filter((t) => t !== tag);
    setInternal(next);
    onChange?.(next);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(input);
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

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
      <div
        onClick={() => inputRef.current?.focus()}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-2)",
          padding: "var(--space-2) var(--space-3)",
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--border-radius)",
          background: "var(--color-surface)",
          cursor: "text",
          minHeight: "42px",
          alignItems: "center",
          transition: "border-color var(--transition-fast), box-shadow var(--transition-fast)",
        }}
        onFocus={() => {
          const el = inputRef.current?.parentElement;
          if (el) {
            el.style.borderColor = "var(--color-accent)";
            el.style.boxShadow = "var(--shadow-accent)";
          }
        }}
        onBlur={() => {
          const el = inputRef.current?.parentElement;
          if (el) {
            el.style.borderColor = "var(--color-border)";
            el.style.boxShadow = "none";
          }
        }}
      >
        {tags.map((tag) => (
          <Chip key={tag} onRemove={() => removeTag(tag)}>
            {tag}
          </Chip>
        ))}
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ""}
          style={{
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-md)",
            flex: 1,
            minWidth: "80px",
            padding: "var(--space-1) 0",
            color: "var(--color-text)",
          }}
        />
      </div>
    </div>
  );
}
