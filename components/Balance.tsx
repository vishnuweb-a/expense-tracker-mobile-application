import { StyleSheet, Text, View } from "react-native";
import Summary from "./summary";
import { colors, radius, shadows, spacing, typography } from "../theme";
import { CURRENCY_SYMBOL, formatAmount } from "../utils/format";

type BalanceProps = {
  amount: number;
  income: number;
  expense: number;
};

/**
 * The primary card of the dashboard: an eyebrow label, the balance rendered as
 * the largest element on screen, a spend meter and the income / expense pair.
 */
const Balance = ({ amount, income, expense }: BalanceProps) => {
  const isNegative = amount < 0;
  const formatted = formatAmount(amount);

  // adjustsFontSizeToFit is iOS-only, so the display size is stepped down by
  // digit count to keep large balances readable on narrow Android screens.
  const displaySize =
    formatted.length > 10 ? 30 : formatted.length > 8 ? 36 : typography.display.fontSize;

  // Share of income already spent, clamped so the meter never overflows.
  const spentRatio = income > 0 ? Math.min(expense / income, 1) : expense > 0 ? 1 : 0;
  const spentPercent = Math.round(spentRatio * 100);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.overline}>Total Balance</Text>

        <View style={styles.periodPill}>
          <Text style={styles.periodText}>This month</Text>
        </View>
      </View>

      <View style={styles.amountRow}>
        <Text style={styles.symbol}>{isNegative ? "-" : ""}{CURRENCY_SYMBOL}</Text>

        <Text
          style={[styles.money, { fontSize: displaySize, lineHeight: displaySize + 6 }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          accessibilityLabel={`Total balance ${formatted} rupees`}
        >
          {formatted}
        </Text>
      </View>

      <View style={styles.meterRow}>
        <View style={styles.meterTrack}>
          {spentPercent > 0 ? (
            <View style={[styles.meterFill, { width: `${Math.max(spentPercent, 4)}%` }]} />
          ) : null}
        </View>

        <Text style={styles.meterLabel}>
          {income > 0 ? `${spentPercent}% of income spent` : "No income recorded yet"}
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Summary title="Income" amount={income} variant="income" />
        <Summary title="Expense" amount={expense} variant="expense" />
      </View>
    </View>
  );
};

export default Balance;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius["2xl"],
    padding: spacing.xl,
    gap: spacing.lg,
    ...shadows.card,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },

  overline: {
    ...typography.overline,
    color: colors.textMuted,
    flexShrink: 1,
  },

  periodPill: {
    backgroundColor: colors.surfaceSunken,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
  },

  periodText: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  amountRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.xs,
  },

  symbol: {
    ...typography.amountLarge,
    color: colors.accent,
    marginTop: 4,
  },

  money: {
    ...typography.display,
    color: colors.accentDeep,
    flexShrink: 1,
  },

  meterRow: {
    gap: spacing.sm,
  },

  meterTrack: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSunken,
    overflow: "hidden",
  },

  meterFill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },

  meterLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },

  summaryRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
});
