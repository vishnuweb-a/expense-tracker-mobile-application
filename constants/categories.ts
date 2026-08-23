import { Ionicons } from "@expo/vector-icons";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export type CategoryVisual = {
  icon: IconName;
  tint: string;
  iconColor: string;
};

/** The category list offered by the Add Transaction form. */
export const CATEGORIES = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Other",
] as const;

const VISUALS: Record<string, CategoryVisual> = {
  Food: { icon: "restaurant", tint: "#FBEBDD", iconColor: "#B4682B" },
  Travel: { icon: "car-sport", tint: "#DFE9FB", iconColor: "#3A5EA8" },
  Shopping: { icon: "bag-handle", tint: "#F3E4F6", iconColor: "#7A3D8C" },
  Bills: { icon: "receipt", tint: "#E6EDEA", iconColor: "#3F6154" },
  Entertainment: { icon: "musical-notes", tint: "#FCE6EC", iconColor: "#B0355C" },
  Income: { icon: "trending-up", tint: "#DCF0E5", iconColor: "#0B6B47" },
  Salary: { icon: "wallet", tint: "#DCF0E5", iconColor: "#0B6B47" },
  Other: { icon: "ellipsis-horizontal", tint: "#EAEEEC", iconColor: "#557064" },
};

const FALLBACK: CategoryVisual = VISUALS.Other;

/** Icon + tint for a category, falling back gracefully for stored values. */
export const getCategoryVisual = (category: string): CategoryVisual =>
  VISUALS[category] ?? FALLBACK;
