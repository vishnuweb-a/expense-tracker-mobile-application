import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";
import { getCategoryVisual } from "../constants/categories";
import { colors, radius, spacing, typography } from "../theme";
import { confirmDestructive } from "../utils/confirm";
import { CURRENCY_SYMBOL, formatAmount, signFor } from "../utils/format";

type TransactionItemProps = {
  title: string;
  category: string;
  amount: number;
  type: "income" | "expense";
  /** Derived display time; hidden when the row has no recoverable timestamp. */
  time?: string | null;
  /** Position in the list, used to stagger the entrance animation. */
  index?: number;
  onDelete: () => void;
};

const TransactionItem = ({
  title,
  category,
  amount,
  type,
  time,
  index = 0,
  onDelete,
}: TransactionItemProps) => {
  const visual = getCategoryVisual(category);
  const isIncome = type === "income";
  const formatted = `${signFor(type)}${CURRENCY_SYMBOL}${formatAmount(amount)}`;

  // Long amounts step down a little so they never crowd out the title.
  const amountSize = formatted.length > 10 ? 13 : 15;

  // Short, staggered fade + rise so a freshly loaded list feels assembled
  // rather than dumped on screen.
  const enter = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(enter, {
      toValue: 1,
      duration: 260,
      delay: Math.min(index * 45, 270),
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [enter, index]);

  const confirmDelete = () =>
    confirmDestructive(
      "Delete transaction",
      `Remove "${title}" from your history?`,
      "Delete",
      onDelete
    );

  return (
    <Animated.View
      style={{
        opacity: enter,
        transform: [
          {
            translateY: enter.interpolate({
              inputRange: [0, 1],
              outputRange: [12, 0],
            }),
          },
        ],
      }}
    >
      <Pressable
        onLongPress={confirmDelete}
        delayLongPress={350}
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${category}, ${isIncome ? "income" : "expense"} of ${formatAmount(amount)} rupees`}
        accessibilityHint="Press and hold to delete this transaction"
        style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      >
        <View style={[styles.avatar, { backgroundColor: visual.tint }]}>
          <Ionicons name={visual.icon} size={19} color={visual.iconColor} />
        </View>

        <View style={styles.middle}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>

          <Text style={styles.meta} numberOfLines={1}>
            {category}
          </Text>
        </View>

        <View style={styles.rightSection}>
          <Text
            style={[
              styles.amount,
              { fontSize: amountSize },
              isIncome && styles.amountIncome,
            ]}
            numberOfLines={1}
          >
            {formatted}
          </Text>

          {/* Sign and colour already carry the type, so the time takes the
              secondary slot whenever the row has one. */}
          <Text style={styles.typeLabel} numberOfLines={1}>
            {time ?? (isIncome ? "Income" : "Expense")}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default TransactionItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },

  pressed: {
    backgroundColor: colors.surfaceMuted,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  middle: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },

  title: {
    ...typography.body,
    fontWeight: "700",
    color: colors.textPrimary,
  },

  meta: {
    ...typography.caption,
    color: colors.textMuted,
  },

  rightSection: {
    alignItems: "flex-end",
    flexShrink: 0,
    maxWidth: "44%",
    gap: 3,
  },

  amount: {
    ...typography.body,
    fontWeight: "800",
    color: colors.textPrimary,
    fontVariant: ["tabular-nums"],
  },

  amountIncome: {
    color: colors.accent,
  },

  typeLabel: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textMuted,
  },
});
