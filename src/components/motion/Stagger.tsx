"use client";

import { Children, type ReactNode } from "react";
import { Reveal } from "./Reveal";

interface StaggerProps {
  staggerDelay?: number;
  direction?: "up" | "down" | "left" | "right";
  children: ReactNode;
}

export function Stagger({ staggerDelay = 0.1, direction = "up", children }: StaggerProps) {
  return (
    <>
      {Children.map(children, (child, i) => (
        <Reveal direction={direction} delay={i * staggerDelay}>
          {child}
        </Reveal>
      ))}
    </>
  );
}
