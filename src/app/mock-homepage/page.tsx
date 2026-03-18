"use client";

import { AnnouncementBanner } from "@/components/feedback/AnnouncementBanner";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { GrainOverlay } from "@/components/experimental/GrainOverlay";
import { MarqueeStrip } from "@/components/experimental/MarqueeStrip";
import { TiltCard } from "@/components/experimental/TiltCard";
import { BorderTracer } from "@/components/experimental/BorderTracer";
import { CourseCarousel } from "@/components/data-display/CourseCarousel";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

const COURSES = [
  { title: "Generative AI for Everyone", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Data Analytics Certificate", type: "Professional Certificate" as const, partner: "DeepLearning.AI" },
  { title: "Retrieval Augmented Generation", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Agentic AI", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Vibe Coding 101 with Replit", type: "Short Course" as const, partner: "Replit" },
  { title: "Machine Learning Specialization", type: "Professional Certificate" as const, partner: "Stanford" },
  { title: "Build with Andrew", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Agent Skills with Anthropic", type: "Short Course" as const, partner: "Anthropic" },
];

const PARTNERS = ["OpenAI", "Google Cloud", "Anthropic", "Hugging Face", "Meta", "LangChain", "Cohere", "AWS", "Weights & Biases", "Coursera", "Stanford"];

export default function MockHomepage() {
  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh" }}>
      {/* ============ ANNOUNCEMENT ============ */}
      <AnnouncementBanner
        message="New course! Enroll in Build and Train an LLM with JAX"
        link={{ label: "Enroll Now", href: "#" }}
      />

      {/* ============ HERO — FULL BLEED NAVY ============ */}
      <section
        style={{
          background: "var(--color-navy)",
          color: "var(--color-text-inverse)",
          position: "relative",
          overflow: "hidden",
          padding: "var(--space-16) var(--space-6) var(--space-12)",
        }}
      >
        <GrainOverlay opacity={0.06} />
        <div style={{ maxWidth: "1024px", margin: "0 auto", position: "relative", zIndex: 2 }}>
          <Reveal direction="up">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-4)" }}>
              <Link href="/" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-sm)", color: "var(--color-accent)", textDecoration: "none" }}>
                &larr; Back to DS
              </Link>
            </div>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "clamp(48px, 8vw, 72px)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                marginBottom: "var(--space-6)",
              }}
            >
              BUILD<br />WITH AI
            </h1>
            <p
              style={{
                fontSize: "var(--text-2xl)",
                opacity: 0.75,
                maxWidth: "480px",
                lineHeight: 1.5,
                marginBottom: "var(--space-8)",
              }}
            >
              AI is the new electricity. Start with world-class courses from Andrew Ng and leading AI companies.
            </p>
            <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", marginBottom: "var(--space-10)" }}>
              <Button
                icon={<ArrowRight size={16} />}
                style={{
                  background: "var(--color-accent)",
                  color: "white",
                  borderColor: "rgba(255,255,255,0.3)",
                  fontSize: "var(--text-lg)",
                  padding: "var(--space-4) var(--space-8)",
                }}
              >
                Start Learning
              </Button>
              <Button
                variant="ghost"
                style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--text-md)" }}
              >
                Explore Courses
              </Button>
            </div>

            {/* Stat counters */}
            <div style={{ display: "flex", gap: "var(--space-10)", fontFamily: "var(--font-heading)" }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: "var(--text-4xl)" }}>
                  <CountUp value={7} duration={800} suffix="M+" />
                </p>
                <p style={{ fontSize: "var(--text-sm)", opacity: 0.5, fontWeight: 500 }}>Learners</p>
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: "var(--text-4xl)" }}>
                  <CountUp value={127} duration={1000} />
                </p>
                <p style={{ fontSize: "var(--text-sm)", opacity: 0.5, fontWeight: 500 }}>Courses</p>
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: "var(--text-4xl)" }}>
                  <CountUp value={14} duration={600} />
                </p>
                <p style={{ fontSize: "var(--text-sm)", opacity: 0.5, fontWeight: 500 }}>Partners</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ MARQUEE PARTNER STRIP ============ */}
      <div style={{ background: "var(--color-accent)", borderTop: "var(--border-width) solid var(--color-border)", borderBottom: "var(--border-width) solid var(--color-border)" }}>
        <MarqueeStrip speed={18}>
          {PARTNERS.map((name) => (
            <span
              key={name}
              style={{
                padding: "var(--space-3) var(--space-8)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-sm)",
                color: "white",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                whiteSpace: "nowrap",
              }}
            >
              {name}
            </span>
          ))}
        </MarqueeStrip>
      </div>

      {/* ============ COURSES — ASYMMETRIC GRID ============ */}
      <section style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
        <Reveal direction="up">
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "var(--space-6)" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>
              AI Courses
            </h2>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-secondary)", cursor: "pointer" }}>
              Explore All &rarr;
            </span>
          </div>
        </Reveal>

        {/* Asymmetric: large featured left, 4 small right */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
          {/* Featured card with tilt */}
          <TiltCard intensity={8} glare>
            <div
              style={{
                background: "linear-gradient(135deg, var(--color-navy) 0%, var(--color-secondary-dark) 100%)",
                border: "var(--border-width) solid var(--color-border)",
                borderRadius: "var(--border-radius)",
                boxShadow: "var(--shadow-lg)",
                padding: "var(--space-8)",
                color: "var(--color-text-inverse)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                minHeight: "360px",
                position: "relative",
              }}
            >
              <div style={{ position: "absolute", top: "var(--space-5)", left: "var(--space-5)" }}><Badge variant="accent" size="sm">Featured</Badge></div>
              <div>
                <Badge size="sm" bg="var(--color-secondary)" color="white">Course</Badge>
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)", lineHeight: 1.1, margin: "var(--space-3) 0" }}>
                  Generative AI for Everyone
                </h3>
                <p style={{ fontSize: "var(--text-md)", opacity: 0.75, marginBottom: "var(--space-5)" }}>
                  Understand how generative AI works and how to use it in your organization.
                </p>
                <Button style={{ background: "var(--color-accent)", color: "white", borderColor: "rgba(255,255,255,0.3)" }}>
                  Enroll Now
                </Button>
              </div>
            </div>
          </TiltCard>

          {/* 4 smaller cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
            <Stagger staggerDelay={0.1}>
              {COURSES.slice(1, 5).map((course) => (
                <div
                  key={course.title}
                  style={{
                    background: "var(--color-surface)",
                    border: "var(--border-width) solid var(--color-border)",
                    borderRadius: "var(--border-radius)",
                    boxShadow: "var(--shadow)",
                    padding: "var(--space-4)",
                    cursor: "pointer",
                    transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translate(-1px, -1px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translate(0, 0)";
                    e.currentTarget.style.boxShadow = "var(--shadow)";
                  }}
                >
                  <div>
                    <Badge size="sm" variant={course.type === "Short Course" ? "default" : "accent"}>
                      {course.type}
                    </Badge>
                    <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)", lineHeight: 1.3, marginTop: "var(--space-3)" }}>
                      {course.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)", fontWeight: 500, marginTop: "var(--space-3)" }}>
                    {course.partner}
                  </p>
                </div>
              ))}
            </Stagger>
          </div>
        </div>

        {/* Carousel below */}
        <div style={{ marginTop: "var(--space-8)" }}>
          <CourseCarousel items={COURSES} />
        </div>
      </section>

      {/* ============ THE BATCH — EDITORIAL ============ */}
      <section style={{ background: "var(--color-surface)", borderTop: "var(--border-width) solid var(--color-border)", borderBottom: "var(--border-width) solid var(--color-border)" }}>
        <div style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "var(--space-6)" }}>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)", marginBottom: "var(--space-2)" }}>
                The Batch
              </p>
              <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>
                What matters in AI right now
              </h2>
            </div>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-accent)", cursor: "pointer" }}>
              Read more &rarr;
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "var(--space-4)" }}>
            <ArticleCard
              title="GPT-5.4 Makes A Splash, AI's Growth on Mobile, Data Centers Go Off-Grid"
              date="Mar 13, 2026"
              excerpt="Should there be a Stack Overflow for AI coding agents to share their learnings with each other?"
              featured
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              <ArticleCard
                title="Anthropic vs. the U.S. Government, Frontier Agent Management"
                date="Mar 06, 2026"
                excerpt="Context Hub, a new tool to give your coding agents the API documentation they need."
              />
              <ArticleCard
                title="Gemini Seizes the Lead, Investors Panic Over Agentic AI"
                date="Feb 27, 2026"
                excerpt="Skill Builder tool to help you understand your AI strengths and what to learn next."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ RESOURCES ============ */}
      <section style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
        <SectionDivider label="Free Resources" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)", marginTop: "var(--space-6)" }}>
          <BorderTracer color="var(--color-accent)" speed={4} active={false}>
            <ResourceCard
              title="How to Build Your Career in AI"
              description="A practical roadmap from AI pioneer Andrew Ng."
              cta="Download"
              emailGate
            />
          </BorderTracer>
          <BorderTracer color="var(--color-secondary)" speed={4} active={false}>
            <ResourceCard
              title="Machine Learning Yearning"
              description="An introductory book about developing ML algorithms."
              cta="Download"
              emailGate
            />
          </BorderTracer>
          <BorderTracer color="var(--color-green)" speed={4} active={false}>
            <ResourceCard
              title="Complete Guide to NLP"
              description="A comprehensive guide covering everything you need to know about NLP."
              cta="Read more"
            />
          </BorderTracer>
        </div>
      </section>

      {/* ============ NEWSLETTER CTA ============ */}
      <section
        style={{
          background: "var(--color-accent)",
          borderTop: "var(--border-width) solid var(--color-border)",
          borderBottom: "var(--border-width) solid var(--color-border)",
          position: "relative",
          overflow: "hidden",
          padding: "var(--space-12) var(--space-6)",
          textAlign: "center",
          color: "var(--color-text-inverse)",
        }}
      >
        <GrainOverlay opacity={0.08} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "500px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-4xl)", marginBottom: "var(--space-3)" }}>
            Stay curious.
          </h2>
          <p style={{ fontSize: "var(--text-md)", opacity: 0.85, marginBottom: "var(--space-6)" }}>
            Get the latest AI news, courses, and insights from Andrew Ng and AI leaders.
          </p>
          <div style={{ display: "flex", gap: "var(--space-2)", maxWidth: "400px", margin: "0 auto" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", left: "var(--space-3)", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)", display: "flex" }}>
                <Mail size={16} />
              </span>
              <input
                type="email"
                placeholder="Your email"
                style={{
                  width: "100%",
                  padding: "var(--space-3) var(--space-4) var(--space-3) var(--space-10)",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-md)",
                  border: "var(--border-width) solid var(--color-border)",
                  borderRadius: "var(--border-radius)",
                  background: "var(--color-surface)",
                  color: "var(--color-text)",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
            <Button
              style={{
                background: "var(--color-navy)",
                color: "white",
                borderColor: "var(--color-border)",
              }}
            >
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer
        style={{
          background: "var(--color-navy)",
          color: "var(--color-text-inverse)",
          padding: "var(--space-10) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1024px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-8)" }}>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-xl)", marginBottom: "var(--space-2)" }}>
                DeepLearning.AI
              </p>
              <p style={{ fontSize: "var(--text-sm)", opacity: 0.5 }}>
                AI is the new electricity. You are the spark.
              </p>
            </div>
            <Link href="/" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-accent)", textDecoration: "none" }}>
              &larr; Back to DS
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-6)" }}>
            {[
              { title: "Learn", items: ["Courses", "Short Courses", "Specializations", "Membership"] },
              { title: "Content", items: ["The Batch", "Andrew's Letter", "Blog", "Resources"] },
              { title: "Community", items: ["Forum", "Events", "Ambassadors"] },
              { title: "Company", items: ["About", "Careers", "Contact", "Help"] },
            ].map((col) => (
              <div key={col.title}>
                <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent)", marginBottom: "var(--space-3)" }}>
                  {col.title}
                </p>
                {col.items.map((item) => (
                  <p key={item} style={{ fontSize: "var(--text-sm)", opacity: 0.6, marginBottom: "var(--space-2)", cursor: "pointer", fontFamily: "var(--font-heading)", fontWeight: 500 }}>
                    {item}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "var(--space-8)", paddingTop: "var(--space-4)", display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", opacity: 0.4, fontFamily: "var(--font-heading)" }}>
            <span>Terms of Use | Privacy Policy</span>
            <span>Mock homepage — Neobrutalist DS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
