"use client";

import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { Card } from "@/components/cards/Card";
import { StatCard } from "@/components/cards/StatCard";
import { Badge } from "@/components/primitives/Badge";
import { paletteColors, type PaletteColor } from "@/lib/tokens";

export default function CardsPage() {
  return (
    <CategoryLayout
      title="Cards"
      description="The card is the fundamental container. Every variant maintains the neobrutalist signature: border, shadow, translate."
      tags={["Card", "Interactive", "Accent", "Colored", "StatCard"]}
    >
      {/* BASE CARDS */}
      <Section title="Base Card" description="Static container. The default workhorse.">
        <ComponentDemo label="Default" bg="muted">
          <Card>
            <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>
              Card Title
            </h3>
            <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)" }}>
              A standard card with 2px border, 4px offset shadow, and 10px border radius.
            </p>
          </Card>
        </ComponentDemo>
      </Section>

      {/* INTERACTIVE */}
      <Section title="Interactive Card" description="Hover lifts the shadow. Press collapses it. The defining interaction.">
        <ComponentDemo label="Hover & Press" bg="muted">
          <Card interactive style={{ maxWidth: "300px" }}>
            <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>
              Interactive Card
            </h3>
            <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)" }}>
              Hover to lift. Press to sink. The shadow tells you what&apos;s happening.
            </p>
          </Card>
          <Card interactive accent style={{ maxWidth: "300px" }}>
            <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)", color: "var(--color-accent)" }}>
              Accent Interactive
            </h3>
            <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)" }}>
              Same interaction, coral border and shadow.
            </p>
          </Card>
        </ComponentDemo>
      </Section>

      {/* COLORED CARDS */}
      <Section title="Colored Cards" description="Border and shadow both take the palette color. From the skill builder's draft archetype pattern.">
        <ComponentDemo label="All Colors" bg="muted">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "var(--space-4)", width: "100%" }}>
            {paletteColors.map((c) => (
              <Card key={c.key} interactive color={c.key as PaletteColor} padding="var(--space-5)">
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: c.hex,
                    border: "var(--border-width) solid var(--color-border)",
                    marginBottom: "var(--space-3)",
                  }}
                />
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)", color: c.hex }}>
                  {c.name}
                </h3>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", marginTop: "var(--space-1)" }}>
                  {c.hex}
                </p>
              </Card>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      {/* STAT CARDS */}
      <Section title="Stat Card" description="Metric display with label, value, and optional change indicator.">
        <ComponentDemo label="Stats" bg="muted">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "var(--space-4)", width: "100%" }}>
            <StatCard label="Total Users" value="12,847" change="+12.5%" />
            <StatCard label="Completion" value="68%" change="+3.2%" color="teal" />
            <StatCard label="Revenue" value="$48.2K" change="-2.1%" color="coral" />
            <StatCard label="Courses" value="127" color="purple" />
          </div>
        </ComponentDemo>
      </Section>

      {/* CARD WITH CONTENT PATTERNS */}
      <Section title="Content Patterns" description="Cards with badges, headers, and structured content.">
        <ComponentDemo label="Rich Content" bg="muted">
          <Card style={{ maxWidth: "360px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-3)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)" }}>
                Introduction to AI
              </h3>
              <Badge variant="accent" size="sm">New</Badge>
            </div>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", marginBottom: "var(--space-2)" }}>
              DeepLearning.AI
            </p>
            <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5, marginBottom: "var(--space-4)" }}>
              A comprehensive introduction to artificial intelligence concepts and applications.
            </p>
            <div style={{ display: "flex", gap: "var(--space-2)" }}>
              <Badge size="sm">Short Course</Badge>
              <Badge size="sm">1.5h</Badge>
            </div>
          </Card>

          <Card interactive style={{ maxWidth: "360px" }}>
            <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", marginBottom: "var(--space-3)" }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "var(--color-secondary)",
                border: "var(--border-width) solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-inverse)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-md)",
              }}>
                3
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>
                  Building RAG Applications
                </h3>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)" }}>
                  Course &middot; 8h
                </p>
              </div>
            </div>
            <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
              Learn to build production-ready RAG systems with vector databases and LLMs.
            </p>
          </Card>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
