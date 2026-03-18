"use client";

import { useState } from "react";
import { Button } from "@/components/primitives/Button";
import { Mail } from "lucide-react";

interface NewsletterSignupProps {
  compact?: boolean;
}

export function NewsletterSignup({ compact = true }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [expanded, setExpanded] = useState(!compact);

  if (!expanded) {
    return (
      <div style={{ display: "flex", gap: "var(--space-2)", maxWidth: "400px" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <span style={{ position: "absolute", left: "var(--space-3)", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)", display: "flex" }}>
            <Mail size={16} />
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            onFocus={() => setExpanded(true)}
            style={{
              width: "100%",
              padding: "var(--space-3) var(--space-4) var(--space-3) var(--space-10)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-md)",
              border: "var(--border-width) solid var(--color-border)",
              borderRadius: "var(--border-radius)",
              background: "var(--color-surface)",
              color: "var(--color-text)",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>
        <Button>Subscribe</Button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "400px",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--border-radius)",
        background: "var(--color-surface)",
        padding: "var(--space-5)",
        boxShadow: "var(--shadow)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-3)" }}>
        <input
          type="text"
          placeholder="First Name"
          style={{
            flex: 1,
            padding: "var(--space-2) var(--space-3)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--border-radius-sm)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-md)",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
        <input
          type="text"
          placeholder="Last Name"
          style={{
            flex: 1,
            padding: "var(--space-2) var(--space-3)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--border-radius-sm)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-md)",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        style={{
          width: "100%",
          padding: "var(--space-2) var(--space-3)",
          border: "1px solid var(--color-border-light)",
          borderRadius: "var(--border-radius-sm)",
          fontFamily: "var(--font-body)",
          fontSize: "var(--text-md)",
          outline: "none",
          boxSizing: "border-box",
        }}
      />
      <label style={{ display: "flex", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", alignItems: "flex-start" }}>
        <input type="checkbox" defaultChecked style={{ marginTop: "3px" }} />
        Keep me updated on the latest news, events, and courses
      </label>
      <Button style={{ width: "100%" }}>Subscribe</Button>
    </div>
  );
}
