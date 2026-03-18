"use client";

import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { colors, paletteColors, typeScale, spacing } from "@/lib/tokens";

function ColorSwatch({
  name,
  hex,
  cssVar,
  large,
}: {
  name: string;
  hex: string;
  cssVar: string;
  large?: boolean;
}) {
  const isDark = hex === "#0A1628" || hex === "#1A1A1A";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
        width: large ? "120px" : "100px",
      }}
    >
      <div
        style={{
          width: "100%",
          height: large ? "80px" : "60px",
          background: hex,
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--border-radius)",
        }}
      />
      <div>
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-sm)",
            color: isDark ? "var(--color-text)" : hex,
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
          {hex}
        </div>
        <div
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--color-text-secondary)",
            fontFamily: "monospace",
          }}
        >
          {cssVar}
        </div>
      </div>
    </div>
  );
}

export default function FoundationsPage() {
  return (
    <CategoryLayout
      title="Foundations"
      description="The design tokens that define the neobrutalist visual language. Colors, typography, spacing, shadows, and borders."
      tags={["Tokens", "Colors", "Typography", "Spacing", "Shadows"]}
    >
      {/* ============ COLORS ============ */}
      <Section title="Core Palette" description="The primary colors that define the identity. Warm off-white background, coral accent, teal secondary.">
        <ComponentDemo label="Core">
          <ColorSwatch name="Background" hex={colors.bg} cssVar="--color-bg" large />
          <ColorSwatch name="Surface" hex={colors.surface} cssVar="--color-surface" large />
          <ColorSwatch name="Accent" hex={colors.accent} cssVar="--color-accent" large />
          <ColorSwatch name="Accent Hover" hex={colors.accentHover} cssVar="--color-accent-hover" large />
          <ColorSwatch name="Secondary" hex={colors.secondary} cssVar="--color-secondary" large />
        </ComponentDemo>
      </Section>

      <Section title="Text & Borders">
        <ComponentDemo label="Text">
          <ColorSwatch name="Text" hex={colors.text} cssVar="--color-text" />
          <ColorSwatch name="Text Secondary" hex={colors.textSecondary} cssVar="--color-text-secondary" />
          <ColorSwatch name="Text Inverse" hex={colors.textInverse} cssVar="--color-text-inverse" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Borders">
          <ColorSwatch name="Border" hex={colors.border} cssVar="--color-border" />
          <ColorSwatch name="Border Light" hex={colors.borderLight} cssVar="--color-border-light" />
        </ComponentDemo>
      </Section>

      <Section title="Extended Palette" description="Eight colors for data visualization, categories, and accent variation.">
        <ComponentDemo label="Palette">
          {paletteColors.map((c) => (
            <ColorSwatch key={c.key} name={c.name} hex={c.hex} cssVar={`--color-${c.key}`} />
          ))}
        </ComponentDemo>
      </Section>

      <Section title="Semantic Colors" description="Status colors for success, warning, error, and info states.">
        <ComponentDemo label="Status">
          <ColorSwatch name="Success" hex={colors.success} cssVar="--color-success" />
          <ColorSwatch name="Warning" hex={colors.warning} cssVar="--color-warning" />
          <ColorSwatch name="Error" hex={colors.error} cssVar="--color-error" />
          <ColorSwatch name="Info" hex={colors.info} cssVar="--color-info" />
        </ComponentDemo>
      </Section>

      {/* ============ TYPOGRAPHY ============ */}
      <Section title="Typography" description="Poppins for headings and UI labels. Open Sans for body text. Two fonts, clear hierarchy.">
        <ComponentDemo label="Heading — Poppins">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {(["5xl", "4xl", "3xl", "2xl", "xl"] as const).map((size) => (
              <div key={size} style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-text-secondary)",
                    width: "80px",
                    flexShrink: 0,
                  }}
                >
                  --text-{size}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: `var(--text-${size})`,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {typeScale[size]} — The quick brown fox
                </span>
              </div>
            ))}
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Body — Open Sans">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {(["lg", "md", "base", "sm", "xs"] as const).map((size) => (
              <div key={size} style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-text-secondary)",
                    width: "80px",
                    flexShrink: 0,
                  }}
                >
                  --text-{size}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: `var(--text-${size})`,
                    lineHeight: 1.6,
                  }}
                >
                  {typeScale[size]} — The quick brown fox jumps over the lazy dog
                </span>
              </div>
            ))}
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Font Weights">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {([
              { weight: 400, label: "Regular (400)", var: "--font-weight-regular" },
              { weight: 500, label: "Medium (500)", var: "--font-weight-medium" },
              { weight: 600, label: "Semibold (600)", var: "--font-weight-semibold" },
              { weight: 700, label: "Bold (700)", var: "--font-weight-bold" },
            ] as const).map((fw) => (
              <div key={fw.weight} style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-text-secondary)",
                    width: "80px",
                    flexShrink: 0,
                  }}
                >
                  {fw.weight}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: fw.weight,
                    fontSize: "var(--text-2xl)",
                  }}
                >
                  {fw.label}
                </span>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      {/* ============ SPACING ============ */}
      <Section title="Spacing" description="8px grid system. All spacing derives from these values.">
        <ComponentDemo label="Scale">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {(Object.entries(spacing) as [string, string][]).map(([key, value]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-text-secondary)",
                    width: "80px",
                    flexShrink: 0,
                  }}
                >
                  --space-{key}
                </span>
                <div
                  style={{
                    height: "var(--space-4)",
                    width: value,
                    background: "var(--color-accent)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "2px",
                  }}
                />
                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      {/* ============ SHADOWS ============ */}
      <Section
        title="Shadows"
        description="The neobrutalist signature: hard offset shadows that shift on interaction. Three sizes plus per-color variants."
      >
        <ComponentDemo label="Shadow Tiers" bg="muted">
          {([
            { label: "Small", shadow: "var(--shadow-sm)", var: "--shadow-sm" },
            { label: "Default", shadow: "var(--shadow)", var: "--shadow" },
            { label: "Large", shadow: "var(--shadow-lg)", var: "--shadow-lg" },
          ] as const).map((s) => (
            <div
              key={s.var}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)" }}
            >
              <div
                style={{
                  width: "120px",
                  height: "80px",
                  background: "var(--color-surface)",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius)",
                  boxShadow: s.shadow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                }}
              >
                {s.label}
              </div>
              <span style={{ fontFamily: "monospace", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
                {s.var}
              </span>
            </div>
          ))}
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Colored Shadows" bg="muted">
          {paletteColors.map((c) => (
            <div
              key={c.key}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)" }}
            >
              <div
                style={{
                  width: "100px",
                  height: "64px",
                  background: "var(--color-surface)",
                  border: `var(--border-width) solid ${c.hex}`,
                  borderRadius: "var(--border-radius)",
                  boxShadow: `4px 4px 0px ${c.hex}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-xs)",
                  color: c.hex,
                }}
              >
                {c.name}
              </div>
            </div>
          ))}
        </ComponentDemo>
      </Section>

      {/* ============ BORDERS ============ */}
      <Section title="Borders & Radius" description="2px solid borders define every surface. Three radius options.">
        <ComponentDemo label="Border Radius" bg="muted">
          {([
            { label: "Small (6px)", radius: "var(--border-radius-sm)", var: "--border-radius-sm" },
            { label: "Default (10px)", radius: "var(--border-radius)", var: "--border-radius" },
            { label: "Large (16px)", radius: "var(--border-radius-lg)", var: "--border-radius-lg" },
          ] as const).map((r) => (
            <div
              key={r.var}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)" }}
            >
              <div
                style={{
                  width: "100px",
                  height: "64px",
                  background: "var(--color-surface)",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: r.radius,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-xs)",
                }}
              >
                {r.label}
              </div>
              <span style={{ fontFamily: "monospace", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
                {r.var}
              </span>
            </div>
          ))}
        </ComponentDemo>
      </Section>

      {/* ============ THE SIGNATURE ============ */}
      <Section
        title="The Neobrutalist Signature"
        description="Three things define this style: 2px borders, offset shadows, and translate-on-interact. Every interactive surface follows this pattern."
      >
        <ComponentDemo label="Interactive Demo — Hover & Press" bg="muted">
          <div
            style={{
              width: "200px",
              height: "120px",
              background: "var(--color-surface)",
              border: "var(--border-width) solid var(--color-border)",
              borderRadius: "var(--border-radius)",
              boxShadow: "var(--shadow)",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "var(--space-1)",
              fontFamily: "var(--font-heading)",
              transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translate(0, 0)";
              e.currentTarget.style.boxShadow = "var(--shadow)";
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "translate(2px, 2px)";
              e.currentTarget.style.boxShadow = "var(--shadow-sm)";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            }}
          >
            <span style={{ fontWeight: 600, fontSize: "var(--text-md)" }}>Hover me</span>
            <span style={{ fontWeight: 400, fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
              then press
            </span>
          </div>

          <div
            style={{
              width: "200px",
              height: "120px",
              background: "var(--color-surface)",
              border: "var(--border-width) solid var(--color-accent)",
              borderRadius: "var(--border-radius)",
              boxShadow: "var(--shadow-accent)",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "var(--space-1)",
              fontFamily: "var(--font-heading)",
              transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = `6px 6px 0px var(--color-accent)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translate(0, 0)";
              e.currentTarget.style.boxShadow = "var(--shadow-accent)";
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "translate(2px, 2px)";
              e.currentTarget.style.boxShadow = `2px 2px 0px var(--color-accent)`;
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = `6px 6px 0px var(--color-accent)`;
            }}
          >
            <span style={{ fontWeight: 600, fontSize: "var(--text-md)", color: "var(--color-accent)" }}>
              Accent variant
            </span>
            <span style={{ fontWeight: 400, fontSize: "var(--text-xs)", color: "var(--color-text-secondary)" }}>
              colored shadow
            </span>
          </div>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
