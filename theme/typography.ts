import { Platform, TextStyle } from "react-native";

/**
 * The reference leans on one condensed hierarchy: tiny muted labels above
 * very large, tightly tracked numerals, with quiet supporting text.
 */
const numeric: TextStyle = {
  fontVariant: ["tabular-nums"],
  ...Platform.select({
    ios: { fontFamily: "System" },
    default: {},
  }),
};

export const typography = {
  display: {
    fontSize: 44,
    lineHeight: 50,
    fontWeight: "800",
    letterSpacing: -1.6,
    ...numeric,
  },
  amountLarge: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    letterSpacing: -1,
    ...numeric,
  },
  amountMedium: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "700",
    letterSpacing: -0.4,
    ...numeric,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "500",
  },
  label: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
} satisfies Record<string, TextStyle>;
