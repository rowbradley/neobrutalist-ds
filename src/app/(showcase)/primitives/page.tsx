"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { Input } from "@/components/primitives/Input";
import { Textarea } from "@/components/primitives/Textarea";
import { Select } from "@/components/primitives/Select";
import { Toggle } from "@/components/primitives/Toggle";
import { Chip } from "@/components/primitives/Chip";
import { IconButton } from "@/components/primitives/IconButton";
import { Heart, Star, Settings, Trash2, Plus, Search, ChevronRight } from "lucide-react";

export default function PrimitivesPage() {
  const [chips, setChips] = useState(["React", "TypeScript", "Tailwind", "Next.js"]);

  return (
    <CategoryLayout
      title="Primitives"
      description="The atomic building blocks. Every component follows the neobrutalist treatment: 2px borders, offset shadows, translate-on-interact."
      tags={["Button", "Badge", "Input", "Select", "Toggle", "Chip"]}
    >
      {/* BUTTONS */}
      <Section title="Button" description="Four variants, three sizes. The shadow grows on hover and collapses on press.">
        <ComponentDemo label="Variants">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Sizes">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="With Icon">
          <Button icon={<Plus size={16} />}>Add Item</Button>
          <Button variant="secondary" icon={<Search size={16} />}>Search</Button>
          <Button variant="ghost" icon={<Settings size={16} />}>Settings</Button>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="States">
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" disabled>Disabled</Button>
        </ComponentDemo>
      </Section>

      {/* BADGES */}
      <Section title="Badge" description="Five variants for labeling and status. Two sizes.">
        <ComponentDemo label="Variants">
          <Badge variant="default">Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="outline">Outline</Badge>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Sizes">
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Custom Colors">
          <Badge bg="var(--color-blue)" color="white">Blue</Badge>
          <Badge bg="var(--color-purple)" color="white">Purple</Badge>
          <Badge bg="var(--color-green)" color="white">Green</Badge>
          <Badge bg="var(--color-gold)" color="var(--color-text)">Gold</Badge>
        </ComponentDemo>
      </Section>

      {/* INPUT & TEXTAREA */}
      <Section title="Input & Textarea" description="Text fields with accent focus ring and error state.">
        <ComponentDemo label="Input">
          <div style={{ width: "100%", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            <Input label="Name" placeholder="Enter your name" />
            <Input label="Email" placeholder="you@example.com" type="email" />
            <Input label="With Error" placeholder="Required field" error="This field is required" />
            <Input placeholder="No label" />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Textarea">
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <Textarea label="Message" placeholder="Type your message..." />
            <Textarea label="With Error" placeholder="Required" error="Please enter a message" />
          </div>
        </ComponentDemo>
      </Section>

      {/* SELECT */}
      <Section title="Select" description="Custom dropdown with chevron. Same focus treatment as Input.">
        <ComponentDemo label="Select">
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <Select
              label="Role"
              options={["Engineer", "Designer", "Product Manager", "Data Scientist"]}
            />
            <Select
              label="Experience"
              options={[
                { value: "beginner", label: "Beginner (0-1 years)" },
                { value: "intermediate", label: "Intermediate (1-3 years)" },
                { value: "advanced", label: "Advanced (3+ years)" },
              ]}
            />
            <Select
              label="With Error"
              options={["Option A", "Option B"]}
              error="Please select an option"
            />
          </div>
        </ComponentDemo>
      </Section>

      {/* TOGGLE */}
      <Section title="Toggle" description="On/off switch with the neobrutalist border treatment.">
        <ComponentDemo label="Toggle">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <Toggle label="Notifications" />
            <Toggle label="Dark mode" checked />
            <Toggle label="Disabled" disabled />
          </div>
        </ComponentDemo>
      </Section>

      {/* CHIP */}
      <Section title="Chip" description="Removable tags with optional color accent.">
        <ComponentDemo label="Removable Chips">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {chips.map((chip) => (
              <Chip key={chip} onRemove={() => setChips((c) => c.filter((x) => x !== chip))}>
                {chip}
              </Chip>
            ))}
            {chips.length === 0 && (
              <span style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)" }}>
                All chips removed.{" "}
                <button
                  onClick={() => setChips(["React", "TypeScript", "Tailwind", "Next.js"])}
                  style={{
                    color: "var(--color-secondary)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "var(--text-sm)",
                    textDecoration: "underline",
                  }}
                >
                  Reset
                </button>
              </span>
            )}
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Colored Chips">
          <Chip color="var(--color-teal)">Teal</Chip>
          <Chip color="var(--color-accent)">Coral</Chip>
          <Chip color="var(--color-purple)">Purple</Chip>
          <Chip color="var(--color-green)">Green</Chip>
        </ComponentDemo>
      </Section>

      {/* ICON BUTTON */}
      <Section title="Icon Button" description="Square buttons for actions. Default and ghost variants.">
        <ComponentDemo label="Default">
          <IconButton icon={<Heart size={18} />} label="Favorite" />
          <IconButton icon={<Star size={18} />} label="Star" />
          <IconButton icon={<Settings size={18} />} label="Settings" />
          <IconButton icon={<Trash2 size={18} />} label="Delete" />
          <IconButton icon={<ChevronRight size={18} />} label="Next" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Ghost">
          <IconButton icon={<Heart size={18} />} label="Favorite" variant="ghost" />
          <IconButton icon={<Star size={18} />} label="Star" variant="ghost" />
          <IconButton icon={<Settings size={18} />} label="Settings" variant="ghost" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Sizes">
          <IconButton icon={<Heart size={14} />} label="Small" size="sm" />
          <IconButton icon={<Heart size={18} />} label="Medium" size="md" />
          <IconButton icon={<Heart size={22} />} label="Large" size="lg" />
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
