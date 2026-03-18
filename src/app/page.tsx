"use client";

import { useState } from "react";
import Link from "next/link";
import { Stagger } from "@/components/motion/Stagger";
import { HoverLift } from "@/components/motion/HoverLift";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { Card } from "@/components/cards/Card";
import { StatCard } from "@/components/cards/StatCard";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { paletteColors } from "@/lib/tokens";

const CATEGORIES = [
  { title: "Foundations", href: "/foundations", description: "Colors, typography, spacing, shadows, borders", color: "var(--color-accent)" },
  { title: "Primitives", href: "/primitives", description: "Button, Badge, Input, Select, Toggle, Chip", color: "var(--color-secondary)" },
  { title: "Cards", href: "/cards", description: "Card variants, interactive states, colored shadows", color: "var(--color-teal)" },
  { title: "Navigation", href: "/navigation", description: "TabNav, Breadcrumbs, Pagination, Avatar", color: "var(--color-blue)" },
  { title: "Feedback", href: "/feedback", description: "Spinner, Progress, Toast, Alert, Skeleton", color: "var(--color-gold)" },
  { title: "Data Display", href: "/data-display", description: "RadarChart, DataTable, Timeline, MetricRow", color: "var(--color-purple)" },
  { title: "Forms", href: "/forms", description: "SelectableCard, RadioGroup, SearchInput, TagInput", color: "var(--color-green)" },
  { title: "Overlays", href: "/overlays", description: "Modal, Dropdown, Tooltip", color: "var(--color-pink)" },
  { title: "Layout", href: "/layout", description: "Container, Grid, Stack, SectionDivider", color: "var(--color-navy)" },
  { title: "Motion", href: "/motion", description: "Reveal, Stagger, HoverLift, CountUp, ExpandCollapse", color: "var(--color-coral)" },
  { title: "Patterns", href: "/patterns", description: "Wizard, Dashboard, Course Card, Search Results", color: "var(--color-secondary-dark)" },
  { title: "Experimental", href: "/experimental", description: "GrainOverlay, TiltCard, ParticleField, GlitchText, BorderTracer", color: "var(--color-accent)" },
];

export default function HomePage() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.dataset.theme = next ? "dark" : "";
      if (!next) delete document.documentElement.dataset.theme;
      return next;
    });
  };

  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh", transition: "background var(--transition-base)" }}>
      {/* DLAI Header */}
      <header
        style={{
          borderBottom: "var(--border-width) solid var(--color-border)",
          background: "var(--color-surface)",
          padding: "var(--space-3) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1024px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-md)", color: "var(--color-accent)" }}>DLAI</span>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-md)", color: "var(--color-text)" }}>Design System</span>
          </div>
          <nav style={{ display: "flex", gap: "var(--space-5)", alignItems: "center" }}>
            <Link href="/foundations" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", textDecoration: "none" }}>Showcase</Link>
            <Link href="/mock-homepage" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", textDecoration: "none" }}>Mock Homepage</Link>
            <Link href="/experimental" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", textDecoration: "none" }}>Experimental</Link>
          </nav>
        </div>
      </header>
      <div style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-16) var(--space-6)" }}>

        {/* ============ HERO ============ */}
        <Reveal direction="up">
          <div style={{ marginBottom: "var(--space-16)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h1
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "clamp(28px, 5vw, 40px)",
                  lineHeight: 1.1,
                  marginBottom: "var(--space-4)",
                  color: "var(--color-text)",
                }}
              >
                Neobrutalist DS
              </h1>
              <button
                onClick={toggleTheme}
                style={{
                  width: "36px",
                  height: "36px",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius-sm)",
                  background: "var(--color-surface)",
                  cursor: "pointer",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
                }}
                aria-label="Toggle dark mode"
              >
                {dark ? "\u2600" : "\u263E"}
              </button>
            </div>
            <p
              style={{
                fontSize: "var(--text-2xl)",
                color: "var(--color-text-secondary)",
                maxWidth: "520px",
                lineHeight: 1.5,
                marginBottom: "var(--space-8)",
              }}
            >
              A design system built on 2px borders, offset shadows, and the satisfying click of a well-pressed button.
            </p>

            {/* Signature blocks */}
            <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", marginBottom: "var(--space-6)" }}>
              <Stagger staggerDelay={0.15} direction="left">
                <HoverLift>
                  <div style={{ width: "56px", height: "56px", background: "var(--color-accent)", border: "var(--border-width) solid var(--color-border)", borderRadius: "var(--border-radius)", boxShadow: "var(--shadow)" }} />
                </HoverLift>
                <HoverLift>
                  <div style={{ width: "56px", height: "56px", background: "var(--color-secondary)", border: "var(--border-width) solid var(--color-border)", borderRadius: "var(--border-radius)", boxShadow: "var(--shadow)" }} />
                </HoverLift>
                <HoverLift>
                  <div style={{ width: "56px", height: "56px", background: "var(--color-surface)", border: "var(--border-width) solid var(--color-border)", borderRadius: "var(--border-radius)", boxShadow: "var(--shadow)" }} />
                </HoverLift>
              </Stagger>
            </div>

            {/* Stats strip */}
            <div
              style={{
                display: "flex",
                gap: "var(--space-6)",
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-sm)",
                color: "var(--color-text-secondary)",
              }}
            >
              <span><strong style={{ fontWeight: 700, color: "var(--color-text)", fontSize: "var(--text-xl)" }}><CountUp value={46} duration={800} /></strong> components</span>
              <span><strong style={{ fontWeight: 700, color: "var(--color-text)", fontSize: "var(--text-xl)" }}><CountUp value={11} duration={600} /></strong> pages</span>
              <span><strong style={{ fontWeight: 700, color: "var(--color-text)", fontSize: "var(--text-xl)" }}><CountUp value={80} duration={700} suffix="+" /></strong> tokens</span>
            </div>
          </div>
        </Reveal>

        {/* ============ THE THREE RULES ============ */}
        <SectionDivider label="The Three Rules" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--space-4)",
            marginBottom: "var(--space-16)",
          }}
        >
          <Reveal delay={0.1}>
            <Card padding="var(--space-6)">
              <div style={{ width: "40px", height: "40px", border: "3px solid var(--color-accent)", borderRadius: "var(--border-radius-sm)", marginBottom: "var(--space-4)" }} />
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>
                2px Borders
              </h3>
              <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                Every surface has one. The thick dark border is the defining mark of every card, button, and input.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.2}>
            <Card padding="var(--space-6)">
              <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
                {["var(--shadow-sm)", "var(--shadow)", "var(--shadow-lg)"].map((s, i) => (
                  <div key={i} style={{ width: "32px", height: "32px", background: "var(--color-surface)", border: "var(--border-width) solid var(--color-border)", borderRadius: "4px", boxShadow: s }} />
                ))}
              </div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>
                Offset Shadows
              </h3>
              <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                Hard shadows that shift with interaction. Small, medium, large — the shadow tells you how elevated something is.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.3}>
            <Card interactive padding="var(--space-6)">
              <div style={{ width: "40px", height: "40px", background: "var(--color-accent)", border: "var(--border-width) solid var(--color-border)", borderRadius: "var(--border-radius-sm)", boxShadow: "var(--shadow-sm)", marginBottom: "var(--space-4)" }} />
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>
                Translate on Interact
              </h3>
              <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                Hover lifts, press sinks. Try this card — the shadow grows and shrinks as you interact.
              </p>
            </Card>
          </Reveal>
        </div>

        {/* ============ PALETTE STRIP ============ */}
        <div
          style={{
            display: "flex",
            borderRadius: "var(--border-radius)",
            overflow: "hidden",
            border: "var(--border-width) solid var(--color-border)",
            marginBottom: "var(--space-16)",
          }}
        >
          {paletteColors.map((c) => (
            <div
              key={c.key}
              style={{
                flex: 1,
                height: "64px",
                background: c.hex,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "var(--text-xs)",
                color: c.key === "gold" ? "#1A1A1A" : "#FFFFFF",
              }}
            >
              {c.name}
            </div>
          ))}
        </div>

        {/* ============ COMPONENT PREVIEW ============ */}
        <SectionDivider label="Component Preview" />

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", alignItems: "flex-start", marginBottom: "var(--space-16)" }}>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div style={{ display: "flex", gap: "var(--space-2)" }}>
            <Badge variant="default">Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
          </div>
          <StatCard label="Completion" value="68%" change="+3.2%" color="teal" />
        </div>

        {/* ============ CATEGORY GRID ============ */}
        <SectionDivider label="Explore" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--space-4)",
          }}
        >
          <Stagger staggerDelay={0.06}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  background: "var(--color-surface)",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius)",
                  boxShadow: "var(--shadow)",
                  padding: "var(--space-6)",
                  transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
                  display: "block",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translate(-1px, -1px)";
                  el.style.boxShadow = "var(--shadow-lg)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translate(0, 0)";
                  el.style.boxShadow = "var(--shadow)";
                }}
                onMouseDown={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translate(2px, 2px)";
                  el.style.boxShadow = "var(--shadow-sm)";
                }}
                onMouseUp={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translate(-1px, -1px)";
                  el.style.boxShadow = "var(--shadow-lg)";
                }}
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: cat.color,
                    border: "var(--border-width) solid var(--color-border)",
                    marginBottom: "var(--space-3)",
                  }}
                />
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "var(--text-xl)",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  {cat.title}
                </h2>
                <p
                  style={{
                    fontSize: "var(--text-base)",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  {cat.description}
                </p>
              </Link>
            ))}
          </Stagger>
        </div>
      </div>
    </div>
  );
}
