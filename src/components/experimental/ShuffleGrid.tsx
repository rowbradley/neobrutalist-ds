"use client";

import { useState, Children, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ShuffleGridProps {
  children: ReactNode;
  cols?: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ShuffleGrid({ children, cols = 4 }: ShuffleGridProps) {
  const items = Children.toArray(children);
  const [order, setOrder] = useState(items.map((_, i) => i));

  const handleShuffle = () => {
    setOrder(shuffle(order));
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: "var(--space-3)",
        }}
      >
        <AnimatePresence mode="popLayout">
          {order.map((idx) => (
            <motion.div
              key={idx}
              layout
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {items[idx]}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div style={{ marginTop: "var(--space-4)", textAlign: "center" }}>
        <button
          onClick={handleShuffle}
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-sm)",
            padding: "var(--space-2) var(--space-5)",
            border: "var(--border-width) solid var(--color-border)",
            borderRadius: "var(--border-radius)",
            background: "var(--color-surface)",
            cursor: "pointer",
            boxShadow: "var(--shadow-sm)",
            transition: "transform var(--transition-fast), box-shadow var(--transition-fast)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translate(-1px, -1px)";
            e.currentTarget.style.boxShadow = "var(--shadow)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translate(0, 0)";
            e.currentTarget.style.boxShadow = "var(--shadow-sm)";
          }}
        >
          Shuffle
        </button>
      </div>
    </div>
  );
}
