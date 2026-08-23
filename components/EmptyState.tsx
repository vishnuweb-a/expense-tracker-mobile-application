import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

type EmptyStateProps = {
  title: string;
  message: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
};

/** Quiet placeholder used when the transaction list has nothing to show. */
const EmptyState = ({ title, message, icon = "receipt-outline" }: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={26} color={colors.accentDeep} />
      </View>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: spacing["3xl"],
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },

  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },

  title: {
    ...typography.title,
    color: colors.textPrimary,
  },

  message: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
    maxWidth: 260,
  },
});
