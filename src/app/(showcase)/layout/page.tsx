"use client";

import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { Container } from "@/components/layout/Container";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { Grid } from "@/components/layout/Grid";
import { Stack } from "@/components/layout/Stack";
import { Card } from "@/components/cards/Card";
import { Badge } from "@/components/primitives/Badge";
import { Button } from "@/components/primitives/Button";

function PlaceholderCard({ label }: { label: string }) {
  return (
    <div
      style={{
        padding: "var(--space-5)",
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow-sm)",
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        fontSize: "var(--text-sm)",
        textAlign: "center",
        color: "var(--color-text-secondary)",
      }}
    >
      {label}
    </div>
  );
}

export default function LayoutPage() {
  return (
    <CategoryLayout
      title="Layout"
      description="Structural primitives for spacing, containment, and grid systems."
      tags={["Container", "Grid", "Stack", "SectionDivider"]}
    >
      <Section title="Container" description="Max-width wrapper with responsive padding. Four sizes.">
        <ComponentDemo label="Size Comparison" bg="muted">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {(["sm", "md", "lg", "xl"] as const).map((size) => (
              <Container key={size} size={size}>
                <div
                  style={{
                    padding: "var(--space-3)",
                    background: "var(--color-surface)",
                    border: "1px dashed var(--color-accent)",
                    borderRadius: "var(--border-radius-sm)",
                    fontFamily: "var(--font-heading)",
                    fontSize: "var(--text-sm)",
                    fontWeight: 600,
                    color: "var(--color-accent)",
                    textAlign: "center",
                  }}
                >
                  Container {size}
                </div>
              </Container>
            ))}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Grid" description="Responsive grid with 1-4 column presets.">
        <ComponentDemo label="4 Columns" bg="muted">
          <div style={{ width: "100%" }}>
            <Grid cols={4}>
              <PlaceholderCard label="1" />
              <PlaceholderCard label="2" />
              <PlaceholderCard label="3" />
              <PlaceholderCard label="4" />
            </Grid>
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="3 Columns" bg="muted">
          <div style={{ width: "100%" }}>
            <Grid cols={3}>
              <PlaceholderCard label="1" />
              <PlaceholderCard label="2" />
              <PlaceholderCard label="3" />
            </Grid>
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="2 Columns" bg="muted">
          <div style={{ width: "100%" }}>
            <Grid cols={2}>
              <PlaceholderCard label="1" />
              <PlaceholderCard label="2" />
            </Grid>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Stack" description="Flex wrapper with consistent gap. Vertical and horizontal.">
        <ComponentDemo label="Horizontal Stack">
          <Stack direction="horizontal" gap="var(--space-3)" align="center">
            <Badge variant="accent">React</Badge>
            <Badge>TypeScript</Badge>
            <Badge>Tailwind</Badge>
            <Button size="sm" variant="secondary">Add</Button>
          </Stack>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Vertical Stack">
          <Stack gap="var(--space-3)">
            <Card padding="var(--space-4)">
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>First item</span>
            </Card>
            <Card padding="var(--space-4)">
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>Second item</span>
            </Card>
            <Card padding="var(--space-4)">
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>Third item</span>
            </Card>
          </Stack>
        </ComponentDemo>
      </Section>

      <Section title="Section Divider" description="Horizontal rules with optional centered labels. From the skill builder's phase-label pattern.">
        <ComponentDemo label="Dividers">
          <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>Content above</p>
            <SectionDivider />
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>Content below</p>
            <SectionDivider label="Phase 2 — Core Skills" />
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>More content</p>
            <SectionDivider label="Optional Steps" />
            <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-md)" }}>Optional content here</p>
          </div>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
