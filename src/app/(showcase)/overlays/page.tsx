"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { Modal } from "@/components/overlays/Modal";
import { Tooltip } from "@/components/overlays/Tooltip";
import { Dropdown } from "@/components/overlays/Dropdown";
import { Button } from "@/components/primitives/Button";
import { Badge } from "@/components/primitives/Badge";
import { Settings, Edit, Trash2, Copy, MoreHorizontal, Info } from "lucide-react";

export default function OverlaysPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <CategoryLayout
      title="Overlays"
      description="Modal dialogs, dropdown menus, and tooltips. All with the bordered neobrutalist treatment."
      tags={["Modal", "Dropdown", "Tooltip"]}
    >
      <Section title="Modal" description="Dialog with 2px border + drop shadow. Header/body/footer sections.">
        <ComponentDemo label="Standard Modal">
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Edit Profile"
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button size="sm" onClick={() => setModalOpen(false)}>Save Changes</Button>
              </>
            }
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-md)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                Update your profile information. Changes will be reflected across all your learning paths.
              </p>
              <div style={{ padding: "var(--space-4)", background: "var(--color-bg)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border-light)" }}>
                <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--color-text-secondary)" }}>
                  Modal body content goes here. Forms, text, cards — anything.
                </p>
              </div>
            </div>
          </Modal>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Confirm Dialog">
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>Delete Course</Button>
          <Modal
            open={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            title="Remove Course?"
            width="400px"
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setConfirmOpen(false)}>Cancel</Button>
                <Button variant="destructive" size="sm" onClick={() => setConfirmOpen(false)}>Remove</Button>
              </>
            }
          >
            <p style={{ fontSize: "var(--text-md)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
              This will remove &quot;Introduction to AI&quot; from your path. You can add it back later from alternatives.
            </p>
          </Modal>
        </ComponentDemo>
      </Section>

      <Section title="Dropdown" description="Positioned menu with keyboard navigation. Neobrutalist card treatment with shadow.">
        <ComponentDemo label="With Icons">
          <Dropdown
            trigger={<Button variant="secondary" icon={<MoreHorizontal size={16} />}>Actions</Button>}
            items={[
              { label: "Edit", value: "edit", icon: <Edit size={14} /> },
              { label: "Duplicate", value: "duplicate", icon: <Copy size={14} /> },
              { label: "Settings", value: "settings", icon: <Settings size={14} /> },
              { label: "Delete", value: "delete", icon: <Trash2 size={14} />, divider: true },
            ]}
            onSelect={(v) => console.log("Selected:", v)}
          />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Simple">
          <Dropdown
            trigger={<Button variant="secondary" size="sm">Sort by</Button>}
            items={[
              { label: "Most Recent", value: "recent" },
              { label: "Alphabetical", value: "alpha" },
              { label: "Duration", value: "duration" },
              { label: "Difficulty", value: "difficulty" },
            ]}
          />
        </ComponentDemo>
      </Section>

      <Section title="Tooltip" description="Expanding the skill builder's pill-tooltip pattern. Dark background with arrow.">
        <ComponentDemo label="Tooltips">
          <div style={{ display: "flex", gap: "var(--space-6)", alignItems: "center" }}>
            <Tooltip content="View course details">
              <Badge variant="accent">Hover me</Badge>
            </Tooltip>
            <Tooltip content="This action cannot be undone">
              <Button variant="destructive" size="sm">Delete</Button>
            </Tooltip>
            <Tooltip content="More information about this feature">
              <span style={{ display: "flex", cursor: "help", color: "var(--color-text-secondary)" }}>
                <Info size={18} />
              </span>
            </Tooltip>
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Bottom Position">
          <Tooltip content="Tooltip below the element" position="bottom">
            <Badge>Bottom tooltip</Badge>
          </Tooltip>
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
