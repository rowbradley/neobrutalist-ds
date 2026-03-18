"use client";

import { useState } from "react";
import { Badge } from "@/components/primitives/Badge";
import { ChevronDown } from "lucide-react";

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterGroup {
  label: string;
  options: FilterOption[];
}

interface FilterSidebarProps {
  groups: FilterGroup[];
  onChange?: (selected: Record<string, string[]>) => void;
}

export function FilterSidebar({ groups, onChange }: FilterSidebarProps) {
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (group: string, value: string) => {
    setSelected((prev) => {
      const curr = prev[group] || [];
      const next = curr.includes(value) ? curr.filter((v) => v !== value) : [...curr, value];
      const updated = { ...prev, [group]: next };
      onChange?.(updated);
      return updated;
    });
  };

  return (
    <div
      style={{
        width: "240px",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        background: "var(--color-surface)",
        padding: "var(--space-4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
      }}
    >
      {groups.map((group) => {
        const isCollapsed = collapsed[group.label];
        return (
          <div key={group.label}>
            <button
              onClick={() => setCollapsed((c) => ({ ...c, [group.label]: !c[group.label] }))}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-sm)",
                color: "var(--color-text)",
                padding: "var(--space-1) 0",
                marginBottom: isCollapsed ? 0 : "var(--space-2)",
              }}
            >
              {group.label}
              <ChevronDown
                size={14}
                style={{
                  transform: isCollapsed ? "rotate(-90deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                  color: "var(--color-text-secondary)",
                }}
              />
            </button>
            {!isCollapsed && (
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {group.options.map((opt) => {
                  const isSelected = (selected[group.label] || []).includes(opt.value);
                  return (
                    <label
                      key={opt.value}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        cursor: "pointer",
                        padding: "var(--space-1) var(--space-2)",
                        borderRadius: "var(--border-radius-sm)",
                        transition: "background var(--transition-fast)",
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-heading)",
                        fontWeight: isSelected ? 600 : 500,
                        color: isSelected ? "var(--color-text)" : "var(--color-text-secondary)",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-bg)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggle(group.label, opt.value)}
                        style={{ accentColor: "var(--color-accent)" }}
                      />
                      <span style={{ flex: 1 }}>{opt.label}</span>
                      {opt.count !== undefined && (
                        <Badge size="sm" variant="outline">
                          {opt.count}
                        </Badge>
                      )}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
