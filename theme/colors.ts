/**
 * Palette extracted from the design reference: a soft mint canvas, white
 * cards, one deep-forest "hero" surface and a single emerald accent.
 * Colour is used for hierarchy, never for decoration.
 */
export const colors = {
  // Canvas
  background: "#E7F0EA",
  backgroundTint: "#D7E7DC",

  // Cards
  surface: "#FFFFFF",
  surfaceMuted: "#F1F5F2",
  surfaceSunken: "#E9EFEB",

  // Deep green hero surface
  forest: "#0C3A28",
  forestSoft: "#11543A",
  forestLine: "rgba(255, 255, 255, 0.12)",

  // Accent
  accent: "#0F8F5F",
  accentDeep: "#0B6B47",
  accentBright: "#4CE08D",
  accentSoft: "#DCF0E5",

  // Text
  textPrimary: "#0E2A20",
  textSecondary: "#557064",
  textMuted: "#8AA398",
  onDark: "#FFFFFF",
  onDarkMuted: "rgba(255, 255, 255, 0.66)",

  // Lines
  border: "#DFE9E3",
  borderStrong: "#CBDBD2",

  // Feedback
  danger: "#B4442C",
  dangerSoft: "#FBE7E1",
} as const;

export type ColorName = keyof typeof colors;
