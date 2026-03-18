/**
 * Design tokens — JS-side mirror of CSS custom properties.
 * Use for charts, SVG, canvas, or any JS that needs token values.
 */

export const colors = {
  bg: "#F8F7F4",
  surface: "#FFFFFF",
  accent: "#F65B66",
  accentHover: "#E5424D",
  secondary: "#237B94",
  secondaryLight: "#2B95B5",
  secondaryDark: "#1C6175",
  border: "#1A1A1A",
  borderLight: "#E5E5E5",
  text: "#1A1A1A",
  textSecondary: "#6B7280",
  textInverse: "#FFFFFF",

  // Extended palette
  blue: "#1C74EB",
  purple: "#A12F9D",
  gold: "#FAB901",
  pink: "#DD3C66",
  teal: "#237B94",
  coral: "#F65B66",
  navy: "#0A1628",
  green: "#2D9F6F",

  // Semantic
  success: "#2D9F6F",
  warning: "#FAB901",
  error: "#F65B66",
  info: "#1C74EB",
} as const;

export const spacing = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
} as const;

export const typeScale = {
  xs: "11px",
  sm: "12px",
  base: "13px",
  md: "14px",
  lg: "15px",
  xl: "16px",
  "2xl": "18px",
  "3xl": "22px",
  "4xl": "24px",
  "5xl": "32px",
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const shadows = {
  sm: `2px 2px 0px ${colors.border}`,
  md: `4px 4px 0px ${colors.border}`,
  lg: `6px 6px 0px ${colors.border}`,
  accent: `4px 4px 0px ${colors.accent}`,
  teal: `4px 4px 0px ${colors.teal}`,
  green: `4px 4px 0px ${colors.green}`,
  blue: `4px 4px 0px ${colors.blue}`,
  purple: `4px 4px 0px ${colors.purple}`,
  gold: `4px 4px 0px ${colors.gold}`,
  pink: `4px 4px 0px ${colors.pink}`,
  navy: `4px 4px 0px ${colors.navy}`,
} as const;

/** All palette colors as an array for iteration (swatches, demos) */
export const paletteColors = [
  { name: "Coral", key: "coral", hex: colors.coral },
  { name: "Teal", key: "teal", hex: colors.teal },
  { name: "Blue", key: "blue", hex: colors.blue },
  { name: "Purple", key: "purple", hex: colors.purple },
  { name: "Gold", key: "gold", hex: colors.gold },
  { name: "Pink", key: "pink", hex: colors.pink },
  { name: "Green", key: "green", hex: colors.green },
  { name: "Navy", key: "navy", hex: colors.navy },
] as const;

export type PaletteColor = (typeof paletteColors)[number]["key"];
