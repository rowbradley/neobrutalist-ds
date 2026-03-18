"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface TextScrambleProps {
  text: string;
  trigger?: "mount" | "hover";
  speed?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

export function TextScramble({ text, trigger = "mount", speed = 30, className }: TextScrambleProps) {
  const [display, setDisplay] = useState(trigger === "mount" ? "" : text);
  const [isScrambling, setIsScrambling] = useState(false);
  const frameRef = useRef(0);
  const startedRef = useRef(false);

  const scramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);
    let iteration = 0;

    const tick = () => {
      const result = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < iteration) return text[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(result);
      iteration += 1 / 2;

      if (iteration < text.length) {
        frameRef.current = window.setTimeout(tick, speed);
      } else {
        setDisplay(text);
        setIsScrambling(false);
      }
    };

    tick();
    return () => clearTimeout(frameRef.current);
  }, [text, speed, isScrambling]);

  useEffect(() => {
    if (trigger === "mount" && !startedRef.current) {
      startedRef.current = true;
      scramble();
    }
    return () => clearTimeout(frameRef.current);
  }, [trigger, scramble]);

  return (
    <span
      className={className}
      onMouseEnter={trigger === "hover" ? scramble : undefined}
      style={{
        fontFamily: "monospace",
        letterSpacing: "0.05em",
        cursor: trigger === "hover" ? "pointer" : undefined,
      }}
    >
      {display || "\u00A0".repeat(text.length)}
    </span>
  );
}
