"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { SelectableCard } from "@/components/forms/SelectableCard";
import { RadioGroup } from "@/components/forms/RadioGroup";
import { CheckboxGroup } from "@/components/forms/CheckboxGroup";
import { SearchInput } from "@/components/forms/SearchInput";
import { TagInput } from "@/components/forms/TagInput";
import { Target, Zap, Globe, Hammer, BookOpen, Award } from "lucide-react";

export default function FormsPage() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <CategoryLayout
      title="Forms"
      description="Selection patterns, option cards, and rich inputs. SelectableCard is ported from the skill builder's intake wizard."
      tags={["SelectableCard", "RadioGroup", "CheckboxGroup", "SearchInput", "TagInput"]}
    >
      <Section title="Selectable Card — Single" description="Full-width option cards. Selected card fills with coral. Ported from the skill builder's intake wizard direction step.">
        <ComponentDemo label="Direction" bg="muted">
          <SelectableCard
            mode="single"
            options={[
              { value: "explore", label: "Explore and find my focus", icon: <Globe size={20} /> },
              { value: "decide", label: "Make better decisions about AI", icon: <Target size={20} /> },
              { value: "apply", label: "Apply AI to my current work", icon: <Zap size={20} /> },
              { value: "build", label: "Build AI-powered products", icon: <Hammer size={20} /> },
              { value: "deepen", label: "Deepen technical AI/ML skills", icon: <BookOpen size={20} /> },
              { value: "transition", label: "Transition into an AI/ML role", icon: <Award size={20} /> },
            ]}
          />
        </ComponentDemo>
      </Section>

      <Section title="Selectable Card — Multi" description="Multi-select mode. Selected cards get green border + check. From the skill builder's experience evidence step.">
        <ComponentDemo label="Experience" bg="muted">
          <SelectableCard
            mode="multi"
            options={[
              { value: "ml-course", label: "Completed an ML course", description: "Andrew Ng's ML specialization or equivalent" },
              { value: "deploy", label: "Deployed a model to production", description: "Any ML model serving real traffic" },
              { value: "llm-app", label: "Built an LLM application", description: "RAG, agents, or fine-tuning" },
              { value: "research", label: "Read research papers regularly", description: "ArXiv, conferences, technical blogs" },
              { value: "team-lead", label: "Led an AI/ML team", description: "Technical leadership or management" },
            ]}
          />
        </ComponentDemo>
      </Section>

      <Section title="Radio Group" description="Custom radio buttons with neobrutalist bordered circles. Vertical and horizontal layouts.">
        <ComponentDemo label="Vertical">
          <div style={{ maxWidth: "300px", width: "100%" }}>
            <RadioGroup
              label="Path Preference"
              options={[
                { value: "guided", label: "Guided — step by step" },
                { value: "flexible", label: "Flexible — choose my pace" },
                { value: "intensive", label: "Intensive — deep dive" },
              ]}
            />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Horizontal">
          <RadioGroup
            label="Time Budget"
            direction="horizontal"
            options={[
              { value: "1-2", label: "1-2 hrs/week" },
              { value: "3-5", label: "3-5 hrs/week" },
              { value: "5-10", label: "5-10 hrs/week" },
              { value: "10+", label: "10+ hrs/week" },
            ]}
          />
        </ComponentDemo>
      </Section>

      <Section title="Checkbox Group" description="Multi-select with custom checkboxes. Coral fill when checked.">
        <ComponentDemo label="Interests">
          <div style={{ maxWidth: "300px", width: "100%" }}>
            <CheckboxGroup
              label="Topics of Interest"
              options={[
                { value: "nlp", label: "Natural Language Processing" },
                { value: "cv", label: "Computer Vision" },
                { value: "rl", label: "Reinforcement Learning" },
                { value: "genai", label: "Generative AI" },
                { value: "mlops", label: "MLOps & Deployment" },
              ]}
            />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Search Input" description="Input with embedded search icon, clear button, and optional loading state.">
        <ComponentDemo label="Search">
          <div style={{ maxWidth: "400px", width: "100%" }}>
            <SearchInput
              placeholder="Search courses..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.currentTarget.value)}
              onClear={() => setSearchValue("")}
            />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Loading State">
          <div style={{ maxWidth: "400px", width: "100%" }}>
            <SearchInput placeholder="Searching..." value="machine learning" onChange={() => {}} loading />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Tag Input" description="Type and press Enter to create chips. Backspace removes the last tag. Combines Input + Chip.">
        <ComponentDemo label="Skills">
          <div style={{ maxWidth: "400px", width: "100%" }}>
            <TagInput label="Skills" placeholder="Add a skill..." />
          </div>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
