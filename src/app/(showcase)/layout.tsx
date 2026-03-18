"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, useCallback } from "react";

const INLINE_LINKS = [
  { href: "/", label: "Home" },
];

const CATEGORIES = [
  {
    title: "Foundation",
    links: [
      { href: "/foundations", label: "Foundations" },
    ],
  },
  {
    title: "Components",
    links: [
      { href: "/primitives", label: "Primitives" },
      { href: "/cards", label: "Cards" },
      { href: "/navigation", label: "Navigation" },
      { href: "/feedback", label: "Feedback" },
      { href: "/overlays", label: "Overlays" },
    ],
  },
  {
    title: "Data & Forms",
    links: [
      { href: "/data-display", label: "Data Display" },
      { href: "/forms", label: "Forms" },
    ],
  },
  {
    title: "System",
    links: [
      { href: "/layout", label: "Layout" },
      { href: "/motion", label: "Motion" },
      { href: "/patterns", label: "Patterns" },
      { href: "/experimental", label: "Experimental" },
    ],
  },
];

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [catOpen, setCatOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCatOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!catOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setCatOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setCatOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [catOpen]);

  const allLinks = CATEGORIES.flatMap((c) => c.links);
  const hasCategoryActive = allLinks.some((l) => isActive(l.href, pathname));

  const [dark, setDark] = useState(false);
  const toggleTheme = useCallback(() => {
    setDark((d) => {
      const next = !d;
      document.documentElement.dataset.theme = next ? "dark" : "";
      if (!next) delete document.documentElement.dataset.theme;
      return next;
    });
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      {/* Fixed header */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          borderBottom: "var(--border-width) solid var(--color-border)",
          background: "var(--color-surface)",
        }}
      >
        <div style={{ maxWidth: "1024px", margin: "0 auto", padding: "var(--space-4) var(--space-6)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "var(--text-xl)",
                textDecoration: "none",
                color: "var(--color-text)",
              }}
            >
              Neobrutalist DS
            </Link>
            <button
              onClick={toggleTheme}
              style={{
                width: "32px",
                height: "32px",
                border: "var(--border-width) solid var(--color-border)",
                borderRadius: "var(--border-radius-sm)",
                background: "var(--color-bg)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                transition: "transform var(--transition-fast)",
              }}
              aria-label="Toggle dark mode"
            >
              {dark ? "\u2600" : "\u263E"}
            </button>
          </div>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              marginTop: "var(--space-2)",
              position: "relative",
            }}
          >
            {INLINE_LINKS.map((link) => {
              const active = isActive(link.href, pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "var(--text-sm)",
                    textDecoration: "none",
                    color: active ? "var(--color-text)" : "var(--color-text-secondary)",
                    borderBottom: active
                      ? "2px solid var(--color-accent)"
                      : "2px solid transparent",
                    paddingBottom: "var(--space-1)",
                    transition: "color var(--transition-fast)",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            <span style={{ color: "var(--color-border-light)" }}>|</span>

            <div style={{ position: "relative" }}>
              <button
                ref={buttonRef}
                onClick={() => setCatOpen((prev) => !prev)}
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: hasCategoryActive || catOpen
                    ? "var(--color-text)"
                    : "var(--color-text-secondary)",
                  borderBottom:
                    hasCategoryActive
                      ? "2px solid var(--color-accent)"
                      : "2px solid transparent",
                  paddingBottom: "var(--space-1)",
                  transition: "color var(--transition-fast)",
                }}
              >
                Categories {catOpen ? "\u25B4" : "\u25BE"}
              </button>

              {catOpen && (
                <div
                  ref={dropdownRef}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "calc(100% + 8px)",
                    width: "420px",
                    border: "var(--border-width) solid var(--color-border)",
                    borderRadius: "var(--border-radius)",
                    background: "var(--color-surface)",
                    boxShadow: "var(--shadow)",
                    padding: "var(--space-4)",
                    zIndex: 50,
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "var(--space-4)",
                    }}
                  >
                    {CATEGORIES.map((cat) => (
                      <div key={cat.title}>
                        <span
                          style={{
                            display: "block",
                            fontFamily: "var(--font-heading)",
                            fontWeight: 700,
                            fontSize: "var(--text-xs)",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--color-text-secondary)",
                            marginBottom: "var(--space-2)",
                          }}
                        >
                          {cat.title}
                        </span>
                        {cat.links.map((link) => {
                          const active = isActive(link.href, pathname);
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              style={{
                                display: "block",
                                padding: "var(--space-1) var(--space-2)",
                                borderRadius: "var(--border-radius-sm)",
                                fontFamily: "var(--font-heading)",
                                fontSize: "var(--text-sm)",
                                fontWeight: 500,
                                textDecoration: "none",
                                color: active ? "var(--color-text)" : "var(--color-text-secondary)",
                                background: active ? "var(--color-bg)" : "transparent",
                                transition: "background var(--transition-fast), color var(--transition-fast)",
                              }}
                            >
                              {link.label}
                            </Link>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Main content with top padding for fixed header */}
      <main style={{ paddingTop: "100px" }}>{children}</main>
    </div>
  );
}
