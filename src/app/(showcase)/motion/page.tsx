"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { HoverLift } from "@/components/motion/HoverLift";
import { CountUp } from "@/components/motion/CountUp";
import { ExpandCollapse } from "@/components/motion/ExpandCollapse";
import { Card } from "@/components/cards/Card";
import { Button } from "@/components/primitives/Button";
import { ChevronDown } from "lucide-react";

function MiniCard({ label, color }: { label: string; color: string }) {
  return (
    <div
      style={{
        width: "140px",
        padding: "var(--space-5)",
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow)",
        textAlign: "center",
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        fontSize: "var(--text-sm)",
        color,
      }}
    >
      {label}
    </div>
  );
}

export default function MotionPage() {
  const [revealKey, setRevealKey] = useState(0);
  const [staggerKey, setStaggerKey] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [countKey, setCountKey] = useState(0);

  return (
    <CategoryLayout
      title="Motion"
      description="Animation primitives using the motion library. Spring-based reveals, stagger containers, hover effects, and animated counters."
      tags={["Reveal", "Stagger", "HoverLift", "CountUp", "ExpandCollapse"]}
    >
      <Section title="Reveal" description="Fade + slide-in on mount. Configurable direction and delay. Spring physics.">
        <ComponentDemo label="Directions" bg="muted">
          <div style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-4)" }}>
              <Button size="sm" variant="secondary" onClick={() => setRevealKey((k) => k + 1)}>
                Replay
              </Button>
            </div>
            <div key={revealKey} style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
              <Reveal direction="up" delay={0}><MiniCard label="Up" color="var(--color-accent)" /></Reveal>
              <Reveal direction="down" delay={0.1}><MiniCard label="Down" color="var(--color-secondary)" /></Reveal>
              <Reveal direction="left" delay={0.2}><MiniCard label="Left" color="var(--color-green)" /></Reveal>
              <Reveal direction="right" delay={0.3}><MiniCard label="Right" color="var(--color-purple)" /></Reveal>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Stagger" description="Container that staggers children's entrance by index. Cards appear one-by-one.">
        <ComponentDemo label="Stagger Demo" bg="muted">
          <div style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-4)" }}>
              <Button size="sm" variant="secondary" onClick={() => setStaggerKey((k) => k + 1)}>
                Replay
              </Button>
            </div>
            <div key={staggerKey} style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center", flexWrap: "wrap" }}>
              <Stagger staggerDelay={0.12}>
                <MiniCard label="Card 1" color="var(--color-coral)" />
                <MiniCard label="Card 2" color="var(--color-teal)" />
                <MiniCard label="Card 3" color="var(--color-blue)" />
                <MiniCard label="Card 4" color="var(--color-gold)" />
                <MiniCard label="Card 5" color="var(--color-purple)" />
              </Stagger>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="HoverLift" description="The neobrutalist signature interaction as a reusable wrapper. Any element gains lift-on-hover, sink-on-press.">
        <ComponentDemo label="Hover & Press" bg="muted">
          <HoverLift>
            <div
              style={{
                padding: "var(--space-6) var(--space-8)",
                background: "var(--color-surface)",
                border: "var(--border-width) solid var(--color-border)",
                borderRadius: "var(--border-radius)",
                boxShadow: "var(--shadow)",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              Hover me — I lift!
            </div>
          </HoverLift>
          <HoverLift>
            <div
              style={{
                padding: "var(--space-6) var(--space-8)",
                background: "var(--color-accent)",
                color: "var(--color-text-inverse)",
                border: "var(--border-width) solid var(--color-border)",
                borderRadius: "var(--border-radius)",
                boxShadow: "var(--shadow-accent)",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              Press me — I sink!
            </div>
          </HoverLift>
        </ComponentDemo>
      </Section>

      <Section title="CountUp" description="Animated number counter with eased interpolation. For hero stats and dashboard metrics.">
        <ComponentDemo label="Counting" bg="muted">
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-4)" }}>
            <Button size="sm" variant="secondary" onClick={() => setCountKey((k) => k + 1)}>
              Replay
            </Button>
          </div>
          <div key={countKey} style={{ display: "flex", gap: "var(--space-8)", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-4xl)" }}>
                <CountUp value={12847} duration={1200} />
              </p>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Users
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-4xl)", color: "var(--color-success)" }}>
                <CountUp value={68} duration={800} suffix="%" />
              </p>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Completion
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-4xl)" }}>
                <CountUp value={127} duration={600} />
              </p>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Courses
              </p>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Expand / Collapse" description="Smooth height animation for accordions and show-more sections. From the skill builder's alternatives accordion.">
        <ComponentDemo label="Accordion" bg="muted">
          <Card padding="0" style={{ maxWidth: "500px", width: "100%", overflow: "hidden" }}>
            <button
              onClick={() => setExpanded((v) => !v)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                padding: "var(--space-4) var(--space-5)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "var(--text-md)",
                color: "var(--color-text)",
              }}
            >
              <span>Alternative Courses (3)</span>
              <ChevronDown
                size={16}
                style={{
                  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>
            <ExpandCollapse open={expanded}>
              <div style={{ padding: "0 var(--space-5) var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {["LLMs with Semantic Search", "Vector Databases 101", "Advanced RAG Techniques"].map((course) => (
                  <div
                    key={course}
                    style={{
                      padding: "var(--space-3) var(--space-4)",
                      border: "1px solid var(--color-border-light)",
                      borderRadius: "var(--border-radius)",
                      fontFamily: "var(--font-heading)",
                      fontSize: "var(--text-sm)",
                      fontWeight: 500,
                    }}
                  >
                    {course}
                  </div>
                ))}
              </div>
            </ExpandCollapse>
          </Card>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
