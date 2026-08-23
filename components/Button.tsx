import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme";

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  style?: ViewStyle;
};

/** Single button primitive: a solid forest pill, plus a quiet outline variant. */
const Button = ({ label, onPress, variant = "primary", icon, style }: ButtonProps) => {
  const isPrimary = variant === "primary";
  const contentColor = isPrimary ? colors.onDark : colors.textPrimary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={contentColor} /> : null}

      <Text style={[styles.label, { color: contentColor }]}>{label}</Text>
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 54,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
  },

  primary: {
    backgroundColor: colors.forest,
    ...shadows.raised,
  },

  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },

  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },

  label: {
    ...typography.body,
    fontWeight: "700",
  },
});
