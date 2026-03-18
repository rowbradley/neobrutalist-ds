"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { GrainOverlay } from "@/components/experimental/GrainOverlay";
import { MarqueeStrip } from "@/components/experimental/MarqueeStrip";
import { TextScramble } from "@/components/experimental/TextScramble";
import { GlitchText } from "@/components/experimental/GlitchText";
import { BorderTracer } from "@/components/experimental/BorderTracer";
import { TiltCard } from "@/components/experimental/TiltCard";
import { MagneticButton } from "@/components/experimental/MagneticButton";
import { ScrollProgress } from "@/components/experimental/ScrollProgress";
import { CursorSpotlight } from "@/components/experimental/CursorSpotlight";
import { MorphingBlob } from "@/components/experimental/MorphingBlob";
import { ParticleField } from "@/components/experimental/ParticleField";
import { TypewriterLines } from "@/components/experimental/TypewriterLines";
import { ShuffleGrid } from "@/components/experimental/ShuffleGrid";
import { Button } from "@/components/primitives/Button";
import { Card } from "@/components/cards/Card";
import { Badge } from "@/components/primitives/Badge";
import { paletteColors } from "@/lib/tokens";

export default function ExperimentalPage() {
  const [scrambleKey, setScrambleKey] = useState(0);
  const [twKey, setTwKey] = useState(0);

  return (
    <CategoryLayout
      title="Experimental"
      description="Ornamental and interactive components. The flair layer — decorative textures, cursor effects, text animations, and visual toys."
      tags={["Grain", "Marquee", "Glitch", "Tilt", "Particles", "Spotlight"]}
    >
      <ScrollProgress />

      <Section title="Grain Overlay" description="SVG fractal noise texture. Adds organic film grain to any surface.">
        <ComponentDemo label="Static & Animated" bg="muted">
          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <div style={{ position: "relative", width: "200px", height: "120px", background: "var(--color-navy)", borderRadius: "var(--border-radius)", border: "var(--border-width) solid var(--color-border)", overflow: "hidden" }}>
              <GrainOverlay opacity={0.08} />
              <div style={{ position: "relative", zIndex: 2, padding: "var(--space-4)", color: "white", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)" }}>Static grain</div>
            </div>
            <div style={{ position: "relative", width: "200px", height: "120px", background: "var(--color-accent)", borderRadius: "var(--border-radius)", border: "var(--border-width) solid var(--color-border)", overflow: "hidden" }}>
              <GrainOverlay opacity={0.1} animated />
              <div style={{ position: "relative", zIndex: 2, padding: "var(--space-4)", color: "white", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)" }}>Animated grain</div>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Marquee Strip" description="Continuous scrolling strip. Pause on hover. CSS-only animation.">
        <ComponentDemo label="Partner Names">
          <div style={{ width: "100%", background: "var(--color-accent)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "var(--border-width) solid var(--color-border)" }}>
            <MarqueeStrip speed={15}>
              {["OpenAI", "Google", "Anthropic", "Meta", "Hugging Face", "LangChain", "Cohere", "AWS"].map((name) => (
                <span key={name} style={{ padding: "var(--space-3) var(--space-6)", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-sm)", color: "white", textTransform: "uppercase", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
                  {name}
                </span>
              ))}
            </MarqueeStrip>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Text Scramble" description="Characters scramble through random glyphs before resolving. Slot machine energy.">
        <ComponentDemo label="On Mount & Hover">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div key={scrambleKey}>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>
                <TextScramble text="NEOBRUTALIST DS" trigger="mount" speed={25} />
              </span>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setScrambleKey((k) => k + 1)}>Replay</Button>
            <div>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-xl)" }}>
                <TextScramble text="HOVER TO SCRAMBLE" trigger="hover" speed={20} />
              </span>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Glitch Text" description="CSS clip-path glitch on hover. Coral + teal offset copies that jitter.">
        <ComponentDemo label="Intensities">
          <div style={{ display: "flex", gap: "var(--space-8)", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-4xl)" }}>
            <GlitchText intensity="subtle">Subtle</GlitchText>
            <GlitchText intensity="medium">Medium</GlitchText>
            <GlitchText intensity="heavy">Heavy</GlitchText>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Border Tracer" description="Animated conic-gradient border that rotates around the element. Alive borders.">
        <ComponentDemo label="Active" bg="muted">
          <BorderTracer color="var(--color-accent)" speed={2}>
            <Card padding="var(--space-6)">
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>Traced Card</h3>
              <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)" }}>The border is alive — watch it rotate.</p>
            </Card>
          </BorderTracer>
          <BorderTracer color="var(--color-secondary)" speed={4}>
            <Card padding="var(--space-6)">
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>Slower, Teal</h3>
              <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)" }}>Different color, different speed.</p>
            </Card>
          </BorderTracer>
        </ComponentDemo>
      </Section>

      <Section title="Tilt Card" description="3D perspective card that tilts toward the cursor. Specular glare follows mouse.">
        <ComponentDemo label="Tilt Demo" bg="muted">
          <TiltCard intensity={20} glare>
            <Card padding="var(--space-8)" style={{ minWidth: "280px" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-2xl)", marginBottom: "var(--space-3)" }}>3D Tilt</h3>
              <p style={{ fontSize: "var(--text-md)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>Move your cursor over this card. It tilts toward you with a specular glare highlight.</p>
              <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                <Badge variant="accent">Interactive</Badge>
                <Badge>3D</Badge>
              </div>
            </Card>
          </TiltCard>
        </ComponentDemo>
      </Section>

      <Section title="Magnetic Button" description="Button that follows the cursor when nearby. Elastic spring return.">
        <ComponentDemo label="Magnetic" bg="muted">
          <div style={{ padding: "var(--space-8)", display: "flex", justifyContent: "center" }}>
            <MagneticButton strength={0.4} radius={120}>
              <Button>I&apos;m magnetic</Button>
            </MagneticButton>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Cursor Spotlight" description="Dark overlay with a flashlight circle that follows the cursor. Hidden content revealed on hover.">
        <ComponentDemo label="Spotlight">
          <CursorSpotlight radius={100}>
            <div style={{ padding: "var(--space-8)", background: "var(--color-navy)", color: "var(--color-text-inverse)", minHeight: "200px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "var(--space-3)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>Hidden Content</h3>
              <p style={{ fontSize: "var(--text-md)", opacity: 0.8 }}>Move your cursor to reveal what&apos;s underneath the overlay.</p>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <Badge bg="var(--color-accent)" color="white">Secret</Badge>
                <Badge bg="var(--color-teal)" color="white">Badge</Badge>
              </div>
            </div>
          </CursorSpotlight>
        </ComponentDemo>
      </Section>

      <Section title="Morphing Blob" description="Organic shape that continuously morphs. Background decoration element.">
        <ComponentDemo label="Blobs" bg="muted">
          <div style={{ display: "flex", gap: "var(--space-8)", alignItems: "center", padding: "var(--space-4)" }}>
            <MorphingBlob color="var(--color-accent)" size={120} speed={6} />
            <MorphingBlob color="var(--color-secondary)" size={100} speed={10} />
            <MorphingBlob color="var(--color-purple)" size={80} speed={8} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Particle Field" description="Canvas particles that respond to cursor proximity. Square particles for the neobrutalist feel.">
        <ComponentDemo label="Interactive Particles">
          <div style={{ position: "relative", width: "100%", height: "200px", borderRadius: "var(--border-radius)", overflow: "hidden", background: "var(--color-navy)" }}>
            <ParticleField count={50} color="#F65B66" interactive shape="square" />
            <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "white", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-2xl)" }}>
              Move cursor here
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Typewriter Lines" description="Lines appearing one-by-one with blinking cursor. Ported from the skill builder's loading sequence.">
        <ComponentDemo label="Typewriter" bg="muted">
          <div key={twKey} style={{ minHeight: "120px" }}>
            <TypewriterLines
              lines={[
                { text: "Scanning courses for engineers...", delay: 0 },
                { text: "Applying shape constraints (8-15h)...", delay: 1500 },
                { text: "Evaluating course sequences...", delay: 3000 },
                { text: "This is the fun part.", delay: 4500, personality: true },
                { text: "Building your sequence...", delay: 6000 },
              ]}
            />
          </div>
          <Button size="sm" variant="secondary" onClick={() => setTwKey((k) => k + 1)} style={{ marginTop: "var(--space-4)" }}>Replay</Button>
        </ComponentDemo>
      </Section>

      <Section title="Shuffle Grid" description="Grid items that reshuffle with spring-physics position transitions.">
        <ComponentDemo label="Shuffle" bg="muted">
          <ShuffleGrid cols={4}>
            {paletteColors.map((c) => (
              <div
                key={c.key}
                style={{
                  height: "60px",
                  background: c.hex,
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-xs)",
                  color: c.key === "gold" ? "#1A1A1A" : "white",
                }}
              >
                {c.name}
              </div>
            ))}
          </ShuffleGrid>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
