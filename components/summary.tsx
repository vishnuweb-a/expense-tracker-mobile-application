import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme";
import SummaryCardProps from "../types/Summary";
import { CURRENCY_SYMBOL, formatAmount } from "../utils/format";

/**
 * Compact income / expense stat, used as a pair of columns beneath the
 * balance so the balance itself stays the loudest number on screen.
 */
const SummaryCard = ({ title, amount, variant = "income" }: SummaryCardProps) => {
  const isIncome = variant === "income";
  const formatted = `${CURRENCY_SYMBOL}${formatAmount(amount)}`;

  // adjustsFontSizeToFit only works on iOS, so these narrow side-by-side cards
  // step the size down by length to keep large totals from being clipped.
  const size =
    formatted.length > 10
      ? 15
      : formatted.length > 8
        ? 17
        : typography.amountMedium.fontSize;

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={[styles.dot, isIncome ? styles.dotIncome : styles.dotExpense]}>
          <Ionicons
            name={isIncome ? "arrow-down" : "arrow-up"}
            size={11}
            color={isIncome ? colors.accentDeep : colors.danger}
          />
        </View>

        <Text style={styles.label} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <Text
        style={[styles.money, { fontSize: size, lineHeight: size + 6 }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {formatted}
      </Text>
    </View>
  );
};

export default SummaryCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  dotIncome: {
    backgroundColor: colors.accentSoft,
  },

  dotExpense: {
    backgroundColor: colors.dangerSoft,
  },

  label: {
    ...typography.caption,
    color: colors.textSecondary,
    flexShrink: 1,
  },

  money: {
    ...typography.amountMedium,
    color: colors.textPrimary,
  },
});
