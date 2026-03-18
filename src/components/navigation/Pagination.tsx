"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  totalPages: number;
  currentPage?: number;
  onChange?: (page: number) => void;
}

export function Pagination({ totalPages, currentPage, onChange }: PaginationProps) {
  const [internal, setInternal] = useState(1);
  const active = currentPage ?? internal;

  const handleClick = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setInternal(page);
    onChange?.(page);
  };

  const pageButtonStyle = (isActive: boolean): React.CSSProperties => ({
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-heading)",
    fontWeight: 600,
    fontSize: "var(--text-sm)",
    border: "var(--border-width) solid var(--color-border)",
    borderRadius: "var(--border-radius-sm)",
    background: isActive ? "var(--color-accent)" : "var(--color-surface)",
    color: isActive ? "var(--color-text-inverse)" : "var(--color-text)",
    cursor: "pointer",
    transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
    boxShadow: isActive ? "var(--shadow-sm)" : "none",
    padding: 0,
  });

  const arrowStyle = (disabled: boolean): React.CSSProperties => ({
    ...pageButtonStyle(false),
    opacity: disabled ? 0.3 : 1,
    cursor: disabled ? "not-allowed" : "pointer",
  });

  // Show max 7 pages with ellipsis
  const getVisiblePages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "...")[] = [];
    if (active <= 4) {
      pages.push(1, 2, 3, 4, 5, "...", totalPages);
    } else if (active >= totalPages - 3) {
      pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", active - 1, active, active + 1, "...", totalPages);
    }
    return pages;
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
      <button
        onClick={() => handleClick(active - 1)}
        disabled={active === 1}
        style={arrowStyle(active === 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>
      {getVisiblePages().map((page, i) =>
        page === "..." ? (
          <span
            key={`dots-${i}`}
            style={{
              width: "36px",
              textAlign: "center",
              fontFamily: "var(--font-heading)",
              color: "var(--color-text-secondary)",
              fontSize: "var(--text-sm)",
            }}
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => handleClick(page)}
            style={pageButtonStyle(page === active)}
            onMouseEnter={(e) => {
              if (page !== active) {
                e.currentTarget.style.transform = "translate(-1px, -1px)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
              }
            }}
            onMouseLeave={(e) => {
              if (page !== active) {
                e.currentTarget.style.transform = "translate(0, 0)";
                e.currentTarget.style.boxShadow = "none";
              }
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "translate(1px, 1px)";
              e.currentTarget.style.boxShadow = "none";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = "var(--shadow-sm)";
            }}
          >
            {page}
          </button>
        )
      )}
      <button
        onClick={() => handleClick(active + 1)}
        disabled={active === totalPages}
        style={arrowStyle(active === totalPages)}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
