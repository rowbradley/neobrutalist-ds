"use client";

import { motion, AnimatePresence } from "motion/react";
import { type ReactNode } from "react";

interface ExpandCollapseProps {
  open: boolean;
  children: ReactNode;
}

export function ExpandCollapse({ open, children }: ExpandCollapseProps) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ overflow: "hidden" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
