import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export type QuickAction = {
  key: string;
  label: string;
  icon: IconName;
  onPress: () => void;
  /** The first action is emphasised, matching the reference's primary tile. */
  emphasis?: boolean;
};

type QuickActionsProps = {
  actions: QuickAction[];
};

/** Row of equal-width shortcut tiles sitting between the cards and the list. */
const QuickActions = ({ actions }: QuickActionsProps) => {
  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <Pressable
          key={action.key}
          onPress={action.onPress}
          accessibilityRole="button"
          accessibilityLabel={action.label}
          style={({ pressed }) => [
            styles.tile,
            action.emphasis ? styles.tileEmphasis : styles.tileMuted,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name={action.icon}
            size={20}
            color={action.emphasis ? colors.accentDeep : colors.textSecondary}
          />

          <Text
            style={[styles.label, action.emphasis && styles.labelEmphasis]}
            numberOfLines={1}
          >
            {action.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default QuickActions;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },

  tile: {
    flex: 1,
    minWidth: 0,
    minHeight: 78,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
  },

  tileEmphasis: {
    backgroundColor: colors.surface,
    ...shadows.card,
  },

  tileMuted: {
    backgroundColor: "rgba(255, 255, 255, 0.55)",
    borderWidth: 1,
    borderColor: colors.border,
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },

  label: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  labelEmphasis: {
    color: colors.textPrimary,
    fontWeight: "700",
  },
});
