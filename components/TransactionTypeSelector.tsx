import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

type TransactionType = "income" | "expense";

type TransactionTypeSelectorProps = {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
};

const OPTIONS: {
  value: TransactionType;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
}[] = [
  { value: "expense", label: "Expense", icon: "arrow-up-circle" },
  { value: "income", label: "Income", icon: "arrow-down-circle" },
];

/** Segmented control with a filled selected state on a sunken track. */
const TransactionTypeSelector = ({ value, onChange }: TransactionTypeSelectorProps) => {
  return (
    <View style={styles.track} accessibilityRole="radiogroup">
      {OPTIONS.map((option) => {
        const selected = value === option.value;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={option.label}
            style={({ pressed }) => [
              styles.segment,
              selected && styles.segmentSelected,
              pressed && !selected && styles.pressed,
            ]}
          >
            <Ionicons
              name={option.icon}
              size={17}
              color={selected ? colors.accentBright : colors.textSecondary}
            />

            <Text style={[styles.label, selected && styles.labelSelected]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default TransactionTypeSelector;

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radius.pill,
    // A white track keeps the unselected segment readable against the mint
    // canvas, which the sunken tone is too close to.
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },

  segment: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 46,
    borderRadius: radius.pill,
  },

  segmentSelected: {
    backgroundColor: colors.forest,
  },

  pressed: {
    opacity: 0.6,
  },

  label: {
    ...typography.label,
    color: colors.textSecondary,
  },

  labelSelected: {
    color: colors.onDark,
  },
});
