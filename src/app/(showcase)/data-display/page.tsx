"use client";

import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { RadarChart } from "@/components/data-display/RadarChart";
import { DataTable } from "@/components/data-display/DataTable";
import { Timeline } from "@/components/data-display/Timeline";
import { MetricRow } from "@/components/data-display/MetricRow";
import { Badge } from "@/components/primitives/Badge";
import { Users, BookOpen, Clock, TrendingUp } from "lucide-react";

const radarAxes = [
  { id: "depth", label: "Depth", color: "#F65B66" },
  { id: "breadth", label: "Breadth", color: "#237B94" },
  { id: "practical", label: "Practical", color: "#2D9F6F" },
  { id: "theory", label: "Theory", color: "#A12F9D" },
  { id: "pace", label: "Pace", color: "#1C74EB" },
  { id: "collab", label: "Collab", color: "#FAB901" },
  { id: "autonomy", label: "Autonomy", color: "#DD3C66" },
  { id: "structure", label: "Structure", color: "#0A1628" },
  { id: "creativity", label: "Creativity", color: "#237B94" },
];

const radarData = {
  depth: 85, breadth: 60, practical: 92, theory: 45,
  pace: 70, collab: 55, autonomy: 80, structure: 65, creativity: 75,
};

const courseColumns = [
  { key: "name", label: "Course", sortable: true },
  { key: "partner", label: "Partner", sortable: true },
  { key: "format", label: "Format" },
  { key: "hours", label: "Hours", sortable: true, align: "right" as const },
];

const courseRows = [
  { name: "AI Python for Beginners", partner: "DeepLearning.AI", format: <Badge size="sm">Short Course</Badge>, hours: "4" },
  { name: "Machine Learning Specialization", partner: "Stanford", format: <Badge size="sm" variant="accent">Course</Badge>, hours: "33" },
  { name: "ChatGPT Prompt Engineering", partner: "OpenAI", format: <Badge size="sm">Short Course</Badge>, hours: "1" },
  { name: "Deep Learning Specialization", partner: "DeepLearning.AI", format: <Badge size="sm" variant="accent">Course</Badge>, hours: "50" },
  { name: "LangChain for LLM Applications", partner: "LangChain", format: <Badge size="sm">Short Course</Badge>, hours: "1.5" },
  { name: "Building RAG Applications", partner: "DeepLearning.AI", format: <Badge size="sm">Short Course</Badge>, hours: "2" },
];

const timelineItems = [
  { title: "Foundations", description: "AI Python, Prompt Engineering basics", date: "Week 1-2", status: "completed" as const },
  { title: "Core Skills", description: "Machine Learning Specialization, data pipelines", date: "Week 3-6", status: "completed" as const },
  { title: "Applied AI", description: "LangChain, RAG applications, fine-tuning", date: "Week 7-9", status: "active" as const, color: "var(--color-teal)" },
  { title: "Specialization", description: "Deep learning, computer vision or NLP track", date: "Week 10-14", status: "upcoming" as const },
  { title: "Capstone", description: "Build and deploy a production AI application", date: "Week 15-16", status: "upcoming" as const },
];

export default function DataDisplayPage() {
  return (
    <CategoryLayout
      title="Data Display"
      description="Charts, tables, timelines, and metric rows. The RadarChart is ported from the skill builder's identity quiz."
      tags={["RadarChart", "DataTable", "Timeline", "MetricRow"]}
    >
      <Section title="Radar Chart" description="SVG radar with animated data polygon. Ported from the skill builder's identity quiz, generalized with configurable axes.">
        <ComponentDemo label="9-Axis Profile" bg="muted">
          <div style={{ display: "flex", justifyContent: "center", padding: "var(--space-4)" }}>
            <RadarChart axes={radarAxes} data={radarData} size={320} />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Small (No Labels)" bg="muted">
          <RadarChart axes={radarAxes} data={radarData} size={160} showLabels={false} accentColor="#237B94" />
        </ComponentDemo>
      </Section>

      <Section title="Data Table" description="Bordered table with sortable columns and hover-highlighted rows.">
        <ComponentDemo label="Course Catalog">
          <div style={{ width: "100%" }}>
            <DataTable columns={courseColumns} rows={courseRows} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Timeline" description="Vertical timeline with connected dots. Derived from the skill builder's phase-group pattern.">
        <ComponentDemo label="Learning Journey" bg="muted">
          <div style={{ maxWidth: "500px", width: "100%" }}>
            <Timeline items={timelineItems} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Metric Row" description="Compact inline stats for dense dashboard views. Hover-highlighted.">
        <ComponentDemo label="Dashboard Metrics">
          <div
            style={{
              width: "100%",
              border: "var(--border-width) solid var(--color-border)",
              borderRadius: "var(--border-radius)",
              overflow: "hidden",
            }}
          >
            <MetricRow label="Active Learners" value="12,847" change="+12.5%" icon={<Users size={16} />} />
            <MetricRow label="Courses Completed" value="3,412" change="+8.3%" icon={<BookOpen size={16} />} />
            <MetricRow label="Avg. Session Time" value="24m" change="-2.1%" icon={<Clock size={16} />} />
            <MetricRow label="Completion Rate" value="68%" change="+3.2%" icon={<TrendingUp size={16} />} />
          </div>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
