"use client";

import { Badge } from "@/components/primitives/Badge";
import { Button } from "@/components/primitives/Button";
import { Clock } from "lucide-react";

interface CourseListCardProps {
  title: string;
  partner: string;
  type: "Short Course" | "Course" | "Professional Certificate";
  difficulty: "Beginner" | "Intermediate";
  duration: string;
  description: string;
}

export function CourseListCard({
  title,
  partner,
  type,
  difficulty,
  duration,
  description,
}: CourseListCardProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "var(--space-5)",
        background: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",
        transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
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
      {/* Thumbnail */}
      <div
        style={{
          width: "200px",
          minHeight: "160px",
          background: "linear-gradient(135deg, var(--color-navy) 0%, var(--color-secondary-dark) 100%)",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-heading)",
          fontWeight: 700,
          fontSize: "var(--text-3xl)",
          color: "rgba(255,255,255,0.15)",
        }}
      >
        DLAI
      </div>
      {/* Content */}
      <div style={{ padding: "var(--space-5)", flex: 1, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
          <Badge size="sm" variant={type === "Short Course" ? "default" : "accent"}>
            {type}
          </Badge>
          <Badge size="sm" variant="outline">
            {difficulty}
          </Badge>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-1)", fontFamily: "var(--font-heading)", fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", fontWeight: 500 }}>
            <Clock size={12} /> {duration}
          </span>
        </div>
        <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "var(--text-lg)", lineHeight: 1.3 }}>
          {title}
        </h3>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)", fontWeight: 500 }}>
          {partner}
        </p>
        <p style={{ fontSize: "var(--text-base)", color: "var(--color-text-secondary)", lineHeight: 1.5, flex: 1 }}>
          {description}
        </p>
        <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
          <Button size="sm">Enroll Now</Button>
          <Button size="sm" variant="secondary">Learn More</Button>
        </div>
      </div>
    </div>
  );
}
