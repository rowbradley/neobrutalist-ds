"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { SelectableCard } from "@/components/forms/SelectableCard";
import { RadioGroup } from "@/components/forms/RadioGroup";
import { ProgressDots } from "@/components/feedback/ProgressDots";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { Card } from "@/components/cards/Card";
import { StatCard } from "@/components/cards/StatCard";
import { MetricRow } from "@/components/data-display/MetricRow";
import { SearchInput } from "@/components/forms/SearchInput";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Dropdown } from "@/components/overlays/Dropdown";
import { TabNav } from "@/components/navigation/TabNav";
import { Grid } from "@/components/layout/Grid";
import {
  Globe, Zap, Hammer, BookOpen,
  MoreHorizontal, ArrowRightLeft, Trash2,
  Users, Clock, TrendingUp, Search,
} from "lucide-react";

/* ============================================================
   Pattern 1: Mini Intake Wizard
   ============================================================ */
function MiniWizard() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<string | string[]>("");
  const [experience, setExperience] = useState<string | string[]>([]);
  const totalSteps = 3;

  return (
    <div style={{ width: "100%", maxWidth: "600px" }}>
      {/* Nav bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-6)" }}>
        <Button
          variant="ghost"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          &larr; Back
        </Button>
        <ProgressDots steps={totalSteps} current={step} />
        <Button
          variant="ghost"
          size="sm"
          disabled={step === totalSteps - 1}
          onClick={() => setStep((s) => s + 1)}
        >
          Next &rarr;
        </Button>
      </div>

      {/* Steps */}
      {step === 0 && (
        <div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
            What&apos;s your direction?
          </h3>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-md)", marginBottom: "var(--space-5)" }}>
            Pick the goal that fits best.
          </p>
          <SelectableCard
            mode="single"
            value={direction}
            onChange={(v) => { setDirection(v); setTimeout(() => setStep(1), 300); }}
            options={[
              { value: "explore", label: "Explore and find my focus", icon: <Globe size={18} /> },
              { value: "apply", label: "Apply AI to my current work", icon: <Zap size={18} /> },
              { value: "build", label: "Build AI-powered products", icon: <Hammer size={18} /> },
              { value: "deepen", label: "Deepen technical skills", icon: <BookOpen size={18} /> },
            ]}
          />
        </div>
      )}
      {step === 1 && (
        <div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
            What have you done?
          </h3>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-md)", marginBottom: "var(--space-5)" }}>
            Select all that apply.
          </p>
          <SelectableCard
            mode="multi"
            value={experience}
            onChange={setExperience}
            options={[
              { value: "course", label: "Completed an ML course" },
              { value: "deploy", label: "Deployed a model" },
              { value: "llm", label: "Built an LLM app" },
            ]}
          />
        </div>
      )}
      {step === 2 && (
        <div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
            Time budget?
          </h3>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-md)", marginBottom: "var(--space-5)" }}>
            How many hours per week can you invest?
          </p>
          <RadioGroup
            direction="vertical"
            options={[
              { value: "1-2", label: "1-2 hours per week" },
              { value: "3-5", label: "3-5 hours per week" },
              { value: "5-10", label: "5-10 hours per week" },
              { value: "10+", label: "10+ hours per week" },
            ]}
          />
          <div style={{ marginTop: "var(--space-6)" }}>
            <Button onClick={() => setStep(0)}>Build My Path</Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Pattern 2: Course Card
   ============================================================ */
function CourseCard({ number, title, partner, reasoning, format, hours }: {
  number: number; title: string; partner: string; reasoning: string; format: string; hours: string;
}) {
  return (
    <div style={{ position: "relative", paddingLeft: "var(--space-12)", borderBottom: "1px solid var(--color-border-light)", paddingTop: "var(--space-5)", paddingBottom: "var(--space-5)" }}>
      {/* Number circle */}
      <div style={{
        position: "absolute", top: "20px", left: 0,
        width: "32px", height: "32px", borderRadius: "50%",
        background: "var(--color-accent)", color: "var(--color-text-inverse)",
        border: "var(--border-width) solid var(--color-border)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-sm)",
      }}>{number}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-2)" }}>
        <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-lg)", flex: 1 }}>{title}</h4>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
          <Badge size="sm">{format} &middot; {hours}</Badge>
          <Dropdown
            trigger={<button style={{ width: "28px", height: "28px", border: "1px solid var(--color-border-light)", borderRadius: "6px", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-secondary)" }}><MoreHorizontal size={14} /></button>}
            items={[
              { label: "Swap", value: "swap", icon: <ArrowRightLeft size={14} /> },
              { label: "Remove", value: "remove", icon: <Trash2 size={14} />, divider: true },
            ]}
          />
        </div>
      </div>
      <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)", fontWeight: 500, marginBottom: "var(--space-2)" }}>{partner}</p>
      <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{reasoning}</p>
    </div>
  );
}

/* ============================================================
   Pattern 3: Search Results
   ============================================================ */
const ALL_COURSES = [
  { name: "AI Python for Beginners", partner: "DeepLearning.AI", hours: "4h" },
  { name: "Machine Learning Specialization", partner: "Stanford", hours: "33h" },
  { name: "ChatGPT Prompt Engineering", partner: "OpenAI", hours: "1h" },
  { name: "Deep Learning Specialization", partner: "DeepLearning.AI", hours: "50h" },
  { name: "LangChain for LLM Applications", partner: "LangChain", hours: "1.5h" },
  { name: "Building RAG Applications", partner: "DeepLearning.AI", hours: "2h" },
];

function SearchResults() {
  const [query, setQuery] = useState("");
  const filtered = query
    ? ALL_COURSES.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : ALL_COURSES;

  return (
    <div style={{ width: "100%", maxWidth: "500px" }}>
      <SearchInput
        placeholder="Search courses..."
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        onClear={() => setQuery("")}
      />
      <div style={{ marginTop: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Search size={24} />}
            title="No courses found"
            description={`No results for "${query}". Try a different search term.`}
          />
        ) : (
          filtered.map((c) => (
            <Card key={c.name} interactive padding="var(--space-4)">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)" }}>{c.name}</h4>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)" }}>{c.partner}</p>
                </div>
                <Badge size="sm">{c.hours}</Badge>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================
   Main Page
   ============================================================ */
export default function PatternsPage() {
  return (
    <CategoryLayout
      title="Patterns"
      description="Composed real-world examples that demonstrate the design system working together. No new components — just composition."
      tags={["Wizard", "Dashboard", "Course Card", "Search"]}
    >
      <Section title="Mini Intake Wizard" description="3-step form composing SelectableCard, RadioGroup, ProgressDots, and Button. Auto-advances on single-select.">
        <ComponentDemo label="Interactive Wizard" bg="muted">
          <MiniWizard />
        </ComponentDemo>
      </Section>

      <Section title="Dashboard Panel" description="StatCards + MetricRows + DataTable composed into a dashboard view.">
        <ComponentDemo label="Dashboard" bg="muted">
          <div style={{ width: "100%" }}>
            <TabNav
              items={[
                { label: "Overview", value: "overview" },
                { label: "Courses", value: "courses" },
                { label: "Learners", value: "learners" },
              ]}
              variant="pill"
            />
            <div style={{ marginTop: "var(--space-5)" }}>
              <Grid cols={4}>
                <StatCard label="Active Users" value="12,847" change="+12.5%" />
                <StatCard label="Completion" value="68%" change="+3.2%" color="teal" />
                <StatCard label="Revenue" value="$48.2K" change="-2.1%" color="coral" />
                <StatCard label="Courses" value="127" color="purple" />
              </Grid>
            </div>
            <div style={{ marginTop: "var(--space-4)", border: "var(--border-width) solid var(--color-border)", borderRadius: "var(--border-radius)", overflow: "hidden" }}>
              <MetricRow label="Avg. Session Time" value="24m" change="+5.3%" icon={<Clock size={16} />} />
              <MetricRow label="New Signups Today" value="342" change="+18.2%" icon={<Users size={16} />} />
              <MetricRow label="Path Completion Rate" value="71%" change="+2.8%" icon={<TrendingUp size={16} />} />
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Course Card (Path Display)" description="Numbered card with badge, reasoning, and action menu. Styled after the skill builder's PathDisplay.">
        <ComponentDemo label="Path Courses">
          <Card padding="0" style={{ width: "100%", maxWidth: "600px", overflow: "hidden" }}>
            <div style={{ padding: "var(--space-5) var(--space-6)", borderBottom: "1px solid var(--color-border-light)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-2xl)" }}>Your Learning Path</h3>
              <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
                <Badge>12 courses</Badge>
                <Badge>~45 hours</Badge>
                <Badge variant="accent">Personalized</Badge>
              </div>
            </div>
            <div style={{ padding: "0 var(--space-6)" }}>
              <CourseCard number={1} title="AI Python for Beginners" partner="DeepLearning.AI" format="Short Course" hours="4h" reasoning="Solid foundation for your applied AI goals. Builds the Python fluency needed for everything that follows." />
              <CourseCard number={2} title="ChatGPT Prompt Engineering" partner="OpenAI" format="Short Course" hours="1h" reasoning="Quick wins — you'll use these techniques daily while learning the rest of the path." />
              <CourseCard number={3} title="Building RAG Applications" partner="DeepLearning.AI" format="Short Course" hours="2h" reasoning="Directly supports your goal of building AI-powered products with retrieval-augmented generation." />
            </div>
          </Card>
        </ComponentDemo>
      </Section>

      <Section title="Search Results" description="Live-filtered course list with SearchInput, interactive Cards, and EmptyState fallback.">
        <ComponentDemo label="Search & Filter" bg="muted">
          <SearchResults />
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
