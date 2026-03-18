"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";

interface HoverLiftProps {
  children: ReactNode;
}

export function HoverLift({ children }: HoverLiftProps) {
  return (
    <motion.div
      whileHover={{
        y: -2,
        x: -1,
        transition: { duration: 0.15 },
      }}
      whileTap={{
        y: 2,
        x: 2,
        transition: { duration: 0.1 },
      }}
      style={{ cursor: "pointer" }}
    >
      {children}
    </motion.div>
  );
}
