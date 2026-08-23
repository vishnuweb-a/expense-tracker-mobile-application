import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme";
import { CURRENCY_SYMBOL, formatAmount } from "../utils/format";

type SpendHighlightCardProps = {
  amount: number;
  transactionCount: number;
  topCategory: string | null;
};

/**
 * Deep-green counterpart to the balance card. It carries a single secondary
 * insight so the dashboard has one dark anchor instead of many coloured cards.
 */
const SpendHighlightCard = ({
  amount,
  transactionCount,
  topCategory,
}: SpendHighlightCardProps) => {
  const formatted = formatAmount(amount);

  // Same digit-count step-down as the balance card (see Balance.tsx).
  const displaySize =
    formatted.length > 10 ? 24 : formatted.length > 8 ? 28 : typography.amountLarge.fontSize;

  return (
    <View style={styles.card}>
      <Text style={styles.overline}>Total Spent</Text>

      <View style={styles.amountRow}>
        <Text style={styles.symbol}>{CURRENCY_SYMBOL}</Text>

        <Text
          style={[styles.money, { fontSize: displaySize, lineHeight: displaySize + 6 }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {formatted}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.pill}>
          <Ionicons name="swap-vertical" size={12} color={colors.forest} />

          <Text style={styles.pillText}>
            {transactionCount} {transactionCount === 1 ? "entry" : "entries"}
          </Text>
        </View>

        <Text style={styles.footerNote} numberOfLines={1}>
          {topCategory ? `Mostly on ${topCategory}` : "Nothing spent yet"}
        </Text>
      </View>
    </View>
  );
};

export default SpendHighlightCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.forest,
    borderRadius: radius["2xl"],
    padding: spacing.xl,
    gap: spacing.md,
    ...shadows.raised,
  },

  overline: {
    ...typography.overline,
    color: colors.onDarkMuted,
  },

  amountRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.xs,
  },

  symbol: {
    ...typography.amountMedium,
    color: colors.accentBright,
    marginTop: 6,
  },

  money: {
    ...typography.amountLarge,
    color: colors.onDark,
    flexShrink: 1,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: colors.accentBright,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },

  pillText: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.forest,
  },

  footerNote: {
    ...typography.caption,
    color: colors.onDarkMuted,
    flexShrink: 1,
    textAlign: "right",
  },
});
