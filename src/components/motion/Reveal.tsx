"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";

interface RevealProps {
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  children: ReactNode;
}

const offsets = {
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
  left: { x: 20, y: 0 },
  right: { x: -20, y: 0 },
};

export function Reveal({ direction = "up", delay = 0, children }: RevealProps) {
  const offset = offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 25,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
