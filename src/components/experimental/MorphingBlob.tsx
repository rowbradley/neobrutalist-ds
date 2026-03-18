"use client";

import { useId } from "react";

interface MorphingBlobProps {
  color?: string;
  size?: number;
  speed?: number; // seconds per cycle
}

export function MorphingBlob({
  color = "var(--color-accent)",
  size = 200,
  speed = 8,
}: MorphingBlobProps) {
  const reactId = useId();
  const id = `blob-${reactId.replace(/:/g, "")}`;

  return (
    <div
      className={`nb-${id}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: color,
        opacity: 0.12,
        borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
        animation: `blobMorph-${id} ${speed}s ease-in-out infinite`,
      }}
    >
      <style>{`
        @keyframes blobMorph-${id} {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          25% { border-radius: 58% 42% 34% 66% / 63% 68% 32% 37%; }
          50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
          75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
          100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
        }
      `}</style>
    </div>
  );
}
