"use client";

import { useState } from "react";
import Link from "next/link";
import { AnnouncementBanner } from "@/components/feedback/AnnouncementBanner";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { CountUp } from "@/components/motion/CountUp";
import { CourseCarousel } from "@/components/data-display/CourseCarousel";
import { LogoCloud } from "@/components/data-display/LogoCloud";
import { FeatureSlide } from "@/components/data-display/FeatureSlide";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { NewsletterSignup } from "@/components/forms/NewsletterSignup";
import { ArrowRight, Sparkles } from "lucide-react";

const COURSES = [
  { title: "Generative AI for Everyone", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Data Analytics Certificate", type: "Professional Certificate" as const, partner: "DeepLearning.AI" },
  { title: "Retrieval Augmented Generation", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Agentic AI", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "PyTorch for Deep Learning", type: "Professional Certificate" as const, partner: "DeepLearning.AI" },
  { title: "Build with Andrew", type: "Course" as const, partner: "DeepLearning.AI" },
  { title: "Vibe Coding 101 with Replit", type: "Short Course" as const, partner: "Replit" },
  { title: "Machine Learning Specialization", type: "Professional Certificate" as const, partner: "Stanford" },
  { title: "Building Towards Computer Use", type: "Short Course" as const, partner: "Anthropic" },
];

const PARTNERS = [
  { name: "OpenAI" }, { name: "Hugging Face" }, { name: "Google Cloud" },
  { name: "Microsoft" }, { name: "AWS" }, { name: "Cohere" },
  { name: "Coursera" }, { name: "Weights & Biases" }, { name: "LangChain" },
  { name: "Lamini" }, { name: "AI for Good Lab" },
];

export default function FaithfulMockHomepage() {
  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh" }}>
      {/* ============ 1. ANNOUNCEMENT BANNER ============ */}
      <AnnouncementBanner
        message="New course! Enroll in Build and Train an LLM with JAX"
        link={{ label: "Enroll Now", href: "#" }}
      />

      {/* ============ 2. HEADER NAV ============ */}
      <header
        style={{
          borderBottom: "var(--border-width) solid var(--color-border)",
          background: "var(--color-surface)",
          padding: "var(--space-4) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-md)", color: "var(--color-accent)" }}>DLAI</span>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-md)" }}>Learning Paths</span>
          </div>
          <nav style={{ display: "flex", gap: "var(--space-5)", alignItems: "center" }}>
            {["Explore Courses", "AI Newsletter", "Community", "Membership"].map((item) => (
              <span key={item} style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", cursor: "pointer" }}>
                {item}
              </span>
            ))}
            <Button size="sm" icon={<ArrowRight size={14} />}>Start Learning</Button>
          </nav>
        </div>
      </header>

      {/* ============ 3. HERO ============ */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--color-navy) 0%, var(--color-secondary-dark) 50%, var(--color-accent) 100%)",
          padding: "var(--space-16) var(--space-6)",
          position: "relative",
          overflow: "hidden",
          borderBottom: "var(--border-width) solid var(--color-border)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", gap: "var(--space-12)" }}>
          {/* Andrew Ng placeholder */}
          <div
            style={{
              width: "280px",
              height: "320px",
              borderRadius: "var(--border-radius-lg)",
              border: "var(--border-width) solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-heading)",
              fontSize: "var(--text-sm)",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            [Andrew Ng Photo]
          </div>
          <div style={{ color: "var(--color-text-inverse)" }}>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "clamp(36px, 5vw, 48px)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: "var(--space-5)",
                textTransform: "uppercase",
              }}
            >
              Build Your<br />First App<br />With AI
            </h1>
            <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <Badge bg="rgba(255,255,255,0.15)" color="white">Beginner Friendly</Badge>
              <Button
                icon={<ArrowRight size={16} />}
                style={{ background: "var(--color-accent)", color: "white", borderColor: "rgba(255,255,255,0.3)" }}
              >
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. NEWSLETTER SIGNUP ============ */}
      <section style={{ maxWidth: "700px", margin: "0 auto", padding: "var(--space-12) var(--space-6)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)", marginBottom: "var(--space-2)" }}>
          AI is the new electricity.<br />You are the spark.
        </h2>
        <p style={{ fontSize: "var(--text-md)", color: "var(--color-text-secondary)", marginBottom: "var(--space-6)" }}>
          Get the latest AI news, courses, events, and insights from Andrew Ng and other AI leaders.
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <NewsletterSignup compact />
        </div>
      </section>

      {/* ============ 5. SOCIAL PROOF ============ */}
      <div
        style={{
          textAlign: "center",
          padding: "var(--space-6)",
          fontFamily: "var(--font-heading)",
          fontSize: "var(--text-2xl)",
          fontWeight: 600,
          color: "var(--color-text)",
          borderTop: "1px solid var(--color-border-light)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        Join over <strong style={{ color: "var(--color-accent)" }}><CountUp value={7} duration={800} />M+</strong> people learning how to use and build AI
      </div>

      {/* ============ 6. COURSE CAROUSEL ============ */}
      <section
        style={{
          background: "var(--color-surface)",
          borderBottom: "var(--border-width) solid var(--color-border)",
          padding: "var(--space-12) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "var(--space-6)" }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)", marginBottom: "var(--space-2)" }}>
                AI Courses and Specializations
              </h2>
              <p style={{ fontSize: "var(--text-md)", color: "var(--color-text-secondary)" }}>
                Build a foundation of machine learning and AI skills, and understand how to apply them in the real world.
              </p>
            </div>
          </div>
          <CourseCarousel items={COURSES} />
          <div style={{ textAlign: "center", marginTop: "var(--space-6)" }}>
            <Button variant="secondary">Explore All Courses</Button>
          </div>
        </div>
      </section>

      {/* ============ 7. PARTNER LOGOS ============ */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "var(--space-10) var(--space-6)" }}>
        <LogoCloud logos={PARTNERS} title="In Collaboration With" />
      </section>

      {/* ============ 8. FEATURED SLIDE ============ */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 var(--space-6) var(--space-12)" }}>
        <FeatureSlide
          eyebrow="New Short Course!"
          title="Build and Train an LLM with JAX"
          description="Build and train a 20M-parameter LLM from scratch using JAX, the open-source library behind Google's Gemini."
          cta="Enroll Now"
          bgColor="var(--color-navy)"
        />
      </section>

      {/* ============ 9. THE BATCH ============ */}
      <section
        style={{
          background: "var(--color-surface)",
          borderTop: "var(--border-width) solid var(--color-border)",
          borderBottom: "var(--border-width) solid var(--color-border)",
          padding: "var(--space-12) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "var(--space-6)" }}>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)", marginBottom: "var(--space-2)" }}>
              The largest weekly AI newsletter
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>
              What matters in AI right now
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)" }}>
            <ArticleCard title="GPT-5.4 Makes A Splash, AI's Growth on Mobile, Data Centers Go Off-Grid" date="Mar 13, 2026" excerpt="Should there be a Stack Overflow for AI coding agents to share their learnings?" />
            <ArticleCard title="Anthropic vs. the U.S. Government, Frontier Agent Management" date="Mar 06, 2026" excerpt="Context Hub — a new tool to give coding agents the API documentation they need." />
            <ArticleCard title="Gemini Seizes the Lead, Investors Panic Over Agentic AI" date="Feb 27, 2026" excerpt="Skill Builder tool to help you understand your AI strengths and what to learn next." />
          </div>
          <div style={{ textAlign: "center", marginTop: "var(--space-6)" }}>
            <Button variant="secondary" size="sm">Read more</Button>
          </div>
        </div>
      </section>

      {/* ============ 10. FREE RESOURCES ============ */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
        <div style={{ textAlign: "center", marginBottom: "var(--space-6)" }}>
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)", marginBottom: "var(--space-2)" }}>Free Resources</p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)" }}>
            Get Started with AI and Machine Learning
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)" }}>
          <ResourceCard title="How to Build Your Career in AI" description="A practical roadmap to building your career in AI from AI pioneer Andrew Ng." cta="Download" emailGate />
          <ResourceCard title="Machine Learning Yearning" description="An introductory book about developing ML algorithms." cta="Download" emailGate />
          <ResourceCard title="A Complete Guide to NLP" description="A comprehensive guide covering all you need to know about NLP." cta="Read more" />
        </div>
      </section>

      {/* ============ 11. FOOTER CTA ============ */}
      <section
        style={{
          background: "var(--color-navy)",
          borderTop: "var(--border-width) solid var(--color-border)",
          padding: "var(--space-12) var(--space-6)",
          textAlign: "center",
          color: "var(--color-text-inverse)",
        }}
      >
        <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-3xl)", marginBottom: "var(--space-3)" }}>
          Stay up to date on the latest news, courses, and AI events
        </h2>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--space-5)" }}>
          <div style={{ display: "flex", gap: "var(--space-2)", maxWidth: "400px", width: "100%" }}>
            <input
              type="email"
              placeholder="Email"
              style={{
                flex: 1,
                padding: "var(--space-3) var(--space-4)",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-md)",
                border: "var(--border-width) solid rgba(255,255,255,0.3)",
                borderRadius: "var(--border-radius)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            <Button style={{ background: "var(--color-accent)", color: "white", borderColor: "rgba(255,255,255,0.3)" }}>
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* ============ 12. FOOTER ============ */}
      <footer
        style={{
          background: "var(--color-navy)",
          color: "var(--color-text-inverse)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          padding: "var(--space-8) var(--space-6)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-lg)", marginBottom: "var(--space-4)" }}>
                <span style={{ color: "var(--color-accent)" }}>DLAI</span> DeepLearning.AI
              </p>
            </div>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              {["Courses", "The Batch", "Community", "Careers", "About", "Contact", "Help"].map((item) => (
                <span key={item} style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-sm)", fontWeight: 500, opacity: 0.6, cursor: "pointer" }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "var(--space-6)", paddingTop: "var(--space-4)", display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", opacity: 0.4, fontFamily: "var(--font-heading)" }}>
            <span>Terms of Use | Privacy Policy</span>
            <Link href="/" style={{ color: "var(--color-accent)", textDecoration: "none" }}>&larr; Back to DS</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
