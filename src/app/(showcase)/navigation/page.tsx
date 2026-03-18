"use client";

import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { TabNav } from "@/components/navigation/TabNav";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Pagination } from "@/components/navigation/Pagination";
import { Avatar } from "@/components/navigation/Avatar";

const tabs = [
  { label: "Path Builder", value: "path" },
  { label: "Draft", value: "draft" },
  { label: "Identity", value: "identity" },
  { label: "Advisor", value: "advisor" },
];

export default function NavigationPage() {
  return (
    <CategoryLayout
      title="Navigation"
      description="Wayfinding components. TabNav matches the skill builder's header pattern, expanded with pill variant."
      tags={["TabNav", "Breadcrumbs", "Pagination", "Avatar"]}
    >
      <Section title="TabNav" description="Underline and pill variants. The underline style matches the skill builder's header nav with coral active indicator.">
        <ComponentDemo label="Underline (Default)">
          <TabNav items={tabs} variant="underline" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Pill">
          <TabNav items={tabs} variant="pill" />
        </ComponentDemo>
      </Section>

      <Section title="Breadcrumbs" description="Hierarchical navigation with chevron separators.">
        <ComponentDemo label="Breadcrumbs">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Courses", href: "/courses" },
              { label: "AI Fundamentals", href: "/courses/ai" },
              { label: "Module 3" },
            ]}
          />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Short">
          <Breadcrumbs
            items={[
              { label: "Settings", href: "/settings" },
              { label: "Profile" },
            ]}
          />
        </ComponentDemo>
      </Section>

      <Section title="Pagination" description="Numbered page buttons with the neobrutalist press interaction.">
        <ComponentDemo label="Standard" bg="muted">
          <Pagination totalPages={10} />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Few Pages" bg="muted">
          <Pagination totalPages={5} />
        </ComponentDemo>
      </Section>

      <Section title="Avatar" description="Bordered circle with initials or image. Three sizes.">
        <ComponentDemo label="Sizes">
          <Avatar name="Rowan Bradley" size="sm" />
          <Avatar name="Rowan Bradley" size="md" />
          <Avatar name="Rowan Bradley" size="lg" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Colors">
          <Avatar name="Andrew Ng" color="var(--color-accent)" />
          <Avatar name="Sarah Chen" color="var(--color-teal)" />
          <Avatar name="Mike Rivera" color="var(--color-purple)" />
          <Avatar name="Julia Kim" color="var(--color-green)" />
          <Avatar name="David Park" color="var(--color-navy)" />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Avatar Group">
          <div style={{ display: "flex" }}>
            {["Andrew Ng", "Sarah Chen", "Mike Rivera", "Julia Kim"].map((name, i) => (
              <div
                key={name}
                style={{
                  marginLeft: i > 0 ? "-8px" : 0,
                  position: "relative",
                  zIndex: 4 - i,
                }}
              >
                <Avatar name={name} size="md" color={["var(--color-accent)", "var(--color-teal)", "var(--color-purple)", "var(--color-green)"][i]} />
              </div>
            ))}
            <div
              style={{
                marginLeft: "-8px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "var(--border-width) solid var(--color-border)",
                background: "var(--color-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "var(--text-xs)",
                color: "var(--color-text-secondary)",
              }}
            >
              +3
            </div>
          </div>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
