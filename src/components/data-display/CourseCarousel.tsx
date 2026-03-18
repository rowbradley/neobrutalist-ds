"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/primitives/Badge";

interface CourseItem {
  title: string;
  type: "Short Course" | "Course" | "Professional Certificate";
  partner: string;
}

interface CourseCarouselProps {
  items: CourseItem[];
}

export function CourseCarousel({ items }: CourseCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  const typeBadgeVariant = (type: string) => {
    if (type === "Professional Certificate") return "accent" as const;
    if (type === "Course") return "success" as const;
    return "default" as const;
  };

  return (
    <div style={{ position: "relative" }}>
      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        style={{
          position: "absolute",
          left: "-20px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "var(--border-width) solid var(--color-border)",
          background: "var(--color-surface)",
          boxShadow: "var(--shadow-sm)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-50%) translate(-1px, -1px)";
          e.currentTarget.style.boxShadow = "var(--shadow)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(-50%)";
          e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        }}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => scroll("right")}
        style={{
          position: "absolute",
          right: "-20px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "var(--border-width) solid var(--color-border)",
          background: "var(--color-surface)",
          boxShadow: "var(--shadow-sm)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-50%) translate(-1px, -1px)";
          e.currentTarget.style.boxShadow = "var(--shadow)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(-50%)";
          e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        }}
      >
        <ChevronRight size={18} />
      </button>

      {/* Scrollable strip */}
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          gap: "var(--space-4)",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          padding: "var(--space-2) var(--space-1)",
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              minWidth: "260px",
              maxWidth: "260px",
              scrollSnapAlign: "start",
              background: "var(--color-surface)",
              border: "var(--border-width) solid var(--color-border)",
              borderRadius: "var(--border-radius)",
              boxShadow: "var(--shadow)",
              overflow: "hidden",
              cursor: "pointer",
              transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
              flexShrink: 0,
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
            {/* Thumbnail placeholder */}
            <div
              style={{
                height: "140px",
                background: `linear-gradient(135deg, var(--color-navy) 0%, var(--color-secondary-dark) 100%)`,
                borderBottom: "var(--border-width) solid var(--color-border)",
                display: "flex",
                alignItems: "flex-end",
                padding: "var(--space-3)",
              }}
            >
              <Badge size="sm" variant={typeBadgeVariant(item.type)} bg={item.type === "Course" ? "var(--color-secondary)" : undefined} color={item.type === "Course" ? "white" : undefined}>
                {item.type}
              </Badge>
            </div>
            {/* Info */}
            <div style={{ padding: "var(--space-4)" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-md)", lineHeight: 1.3, marginBottom: "var(--space-2)" }}>
                {item.title}
              </p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", fontFamily: "var(--font-heading)", fontWeight: 500 }}>
                {item.partner}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
