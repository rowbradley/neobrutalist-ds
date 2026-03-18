"use client";

import { useEffect, useRef, useState } from "react";

interface RadarAxis {
  id: string;
  label: string;
  color?: string;
}

interface RadarChartProps {
  axes: RadarAxis[];
  data: Record<string, number>; // 0-100 per axis id
  size?: number;
  showLabels?: boolean;
  animated?: boolean;
  accentColor?: string;
}

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function getTextAnchor(angleDeg: number): "start" | "middle" | "end" {
  const n = ((angleDeg % 360) + 360) % 360;
  if (n < 20 || n > 340) return "middle";
  if (n >= 20 && n <= 160) return "start";
  if (n > 200 && n <= 340) return "end";
  return "middle";
}

function getLabelOffset(angleDeg: number) {
  const n = ((angleDeg % 360) + 360) % 360;
  let dx = 0, dy = 0;
  if (n < 20 || n > 340) dy = -6;
  else if (n > 160 && n < 200) dy = 12;
  if (n >= 20 && n <= 160) dx = 4;
  if (n > 200 && n <= 340) dx = -4;
  return { dx, dy };
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

const ANIMATION_DURATION = 600;

export function RadarChart({
  axes,
  data,
  size = 300,
  showLabels = true,
  animated = true,
  accentColor = "var(--color-accent)",
}: RadarChartProps) {
  const zeroData = Object.fromEntries(axes.map((a) => [a.id, 0]));
  const [display, setDisplay] = useState<Record<string, number>>(animated ? zeroData : data);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const fromRef = useRef<Record<string, number>>(zeroData);

  useEffect(() => {
    if (!animated) { setDisplay(data); return; }
    fromRef.current = { ...display };
    startRef.current = 0;

    function tick(ts: number) {
      if (!startRef.current) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / ANIMATION_DURATION, 1);
      const eased = easeOutCubic(progress);
      const result: Record<string, number> = {};
      for (const axis of axes) {
        const from = fromRef.current[axis.id] ?? 0;
        const to = data[axis.id] ?? 0;
        result[axis.id] = from + (to - from) * eased;
      }
      setDisplay(result);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [data, animated]); // eslint-disable-line react-hooks/exhaustive-deps

  const cx = size / 2, cy = size / 2;
  const labelPad = showLabels ? 55 : 10;
  const maxR = size / 2 - labelPad;
  const step = 360 / axes.length;
  const rings = [0.25, 0.5, 0.75, 1];

  const points = axes.map((axis, i) => {
    const angle = i * step;
    const value = (display[axis.id] ?? 0) / 100;
    return polarToCartesian(cx, cy, maxR * value, angle);
  });

  const dataPath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";

  // Resolve accent color — CSS var won't work in SVG fill directly in all browsers
  const resolvedColor = accentColor.startsWith("var(") ? "#F65B66" : accentColor;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
      {/* Grid rings */}
      {rings.map((level) => {
        const rp = Array.from({ length: axes.length }, (_, i) => polarToCartesian(cx, cy, maxR * level, i * step));
        const d = rp.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
        return <path key={level} d={d} fill="none" stroke="#E5E5E5" strokeWidth={1} />;
      })}

      {/* Spokes + labels */}
      {axes.map((axis, i) => {
        const angle = i * step;
        const outer = polarToCartesian(cx, cy, maxR, angle);
        const labelPt = polarToCartesian(cx, cy, maxR + 14, angle);
        const color = axis.color || "#6B7280";
        const offset = getLabelOffset(angle);
        return (
          <g key={axis.id}>
            <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke={color} strokeWidth={1.5} strokeOpacity={0.5} />
            {showLabels && (
              <text
                x={labelPt.x + offset.dx}
                y={labelPt.y + offset.dy}
                textAnchor={getTextAnchor(angle)}
                fill={color}
                fontSize={11}
                fontFamily="'Open Sans', sans-serif"
                fontWeight={500}
              >
                {axis.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Data polygon */}
      <path d={dataPath} fill={resolvedColor} fillOpacity={0.15} stroke={resolvedColor} strokeWidth={2} strokeLinejoin="round" />

      {/* Data dots */}
      {points.map((p, i) => {
        const color = axes[i].color || resolvedColor;
        return <circle key={axes[i].id} cx={p.x} cy={p.y} r={3.5} fill={color} stroke="#FFFFFF" strokeWidth={1.5} />;
      })}
    </svg>
  );
}
