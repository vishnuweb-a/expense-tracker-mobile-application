import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { getCategoryVisual } from "../constants/categories";
import { colors, radius, spacing, typography } from "../theme";

type CategoryChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

/** Icon + label chip used by the category picker; wraps freely on any width. */
const CategoryChip = ({ label, selected, onPress }: CategoryChipProps) => {
  const visual = getCategoryVisual(label);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${label} category`}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipIdle,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={visual.icon}
        size={15}
        color={selected ? colors.accentBright : visual.iconColor}
      />

      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
};

export default CategoryChip;

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 44,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
  },

  chipIdle: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },

  chipSelected: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  label: {
    ...typography.label,
    color: colors.textSecondary,
  },

  labelSelected: {
    color: colors.onDark,
  },
});
