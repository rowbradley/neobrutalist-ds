"use client";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

const sizeMap = {
  sm: { box: "28px", text: "var(--text-xs)" },
  md: { box: "36px", text: "var(--text-sm)" },
  lg: { box: "48px", text: "var(--text-lg)" },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function Avatar({ name, src, size = "md", color }: AvatarProps) {
  const s = sizeMap[size];
  const bg = color || "var(--color-secondary)";

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        style={{
          width: s.box,
          height: s.box,
          borderRadius: "50%",
          border: "var(--border-width) solid var(--color-border)",
          objectFit: "cover",
        }}
      />
    );
  }

  return (
    <div
      title={name}
      style={{
        width: s.box,
        height: s.box,
        borderRadius: "50%",
        border: "var(--border-width) solid var(--color-border)",
        background: bg,
        color: "var(--color-text-inverse)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-heading)",
        fontWeight: 700,
        fontSize: s.text,
        flexShrink: 0,
      }}
    >
      {getInitials(name)}
    </div>
  );
}
