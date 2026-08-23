import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme";

type HeaderProps = {
  title: string;
  subtitle?: string;
  /** When provided the brand mark is replaced by a back button. */
  onBack?: () => void;
  /** Secondary screens drop the avatar so the header stays focused. */
  showAvatar?: boolean;
};

/**
 * Shared screen header: a square icon slot on the left, stacked title block in
 * the middle and a circular avatar slot on the right.
 */
export default function Header({
  title,
  subtitle,
  onBack,
  showAvatar = true,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          style={({ pressed }) => [
            styles.iconSlot,
            styles.iconSlotLight,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
        </Pressable>
      ) : (
        <View style={[styles.iconSlot, styles.iconSlotDark]}>
          <Ionicons name="wallet" size={20} color={colors.accentBright} />
        </View>
      )}

      <View style={styles.titleBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {showAvatar ? (
        <View style={styles.avatar}>
          <Ionicons name="person" size={18} color={colors.accentDeep} />
        </View>
      ) : null}
    </View>
  );
}

const SLOT = 44;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },

  iconSlot: {
    width: SLOT,
    height: SLOT,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  iconSlotDark: {
    backgroundColor: colors.forest,
    ...shadows.card,
  },

  iconSlotLight: {
    backgroundColor: colors.surface,
    ...shadows.card,
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },

  titleBlock: {
    flex: 1,
  },

  title: {
    ...typography.title,
    color: colors.textPrimary,
  },

  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },

  avatar: {
    width: SLOT,
    height: SLOT,
    borderRadius: SLOT / 2,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.surface,
  },
});
