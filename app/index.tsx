import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Balance from "../components/Balance";
import EmptyState from "../components/EmptyState";
import Header from "../components/header";
import QuickActions from "../components/QuickActions";
import SpendHighlightCard from "../components/SpendHighlightCard";
import TransactionItem from "../components/transactionitem";
import { useTransactions } from "../context/transactionContext";
import { colors, radius, shadows, spacing, typography } from "../theme";
import { timeFromId } from "../utils/format";

export default function HomeScreen() {
  const { transactions, deleteTransaction } = useTransactions();
  const insets = useSafeAreaInsets();

  const totalIncome = transactions
    .filter((transaction) => {
      return transaction.type === "income";
    })
    .reduce((total, current) => total + current.amount, 0);
  const totalExpense = transactions
    .filter((transaction) => {
      return transaction.type === "expense";
    })
    .reduce((total, current) => total + current.amount, 0);
  const balance = totalIncome - totalExpense;

  // Highest-spending category, used as the single insight on the dark card.
  const topCategory = useMemo(() => {
    const totals = new Map<string, number>();

    transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        totals.set(
          transaction.category,
          (totals.get(transaction.category) ?? 0) + transaction.amount
        );
      });

    let best: string | null = null;
    let bestAmount = 0;

    totals.forEach((amount, category) => {
      if (amount > bestAmount) {
        best = category;
        bestAmount = amount;
      }
    });

    return best;
  }, [transactions]);

  // Newest first, without mutating the array held in context.
  const orderedTransactions = useMemo(
    () => [...transactions].reverse(),
    [transactions]
  );

  const expenseCount = transactions.filter(
    (transaction) => transaction.type === "expense"
  ).length;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  const openForm = (type?: "income" | "expense") =>
    router.push({
      pathname: "/add-transaction",
      params: type ? { type } : {},
    });

  const listHeader = (
    <View>
      <Header title="Expense Tracker" subtitle={today} />

      <View style={styles.stack}>
        <Balance amount={balance} income={totalIncome} expense={totalExpense} />

        <SpendHighlightCard
          amount={totalExpense}
          transactionCount={expenseCount}
          topCategory={topCategory}
        />

        <QuickActions
          actions={[
            {
              key: "add",
              label: "Add",
              icon: "add",
              emphasis: true,
              onPress: () => openForm(),
            },
            {
              key: "income",
              label: "Income",
              icon: "trending-up",
              onPress: () => openForm("income"),
            },
            {
              key: "expense",
              label: "Expense",
              icon: "trending-down",
              onPress: () => openForm("expense"),
            },
          ]}
        />
      </View>

      <View style={[styles.panel, styles.panelTop]}>
        <View style={styles.panelHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

          <View style={styles.countPill}>
            <Text style={styles.countText}>{transactions.length}</Text>
          </View>
        </View>

        {transactions.length > 0 ? (
          <Text style={styles.panelHint}>Press and hold a row to delete it</Text>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <FlatList
        data={orderedTransactions}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={[
          styles.transactionList,
          { paddingBottom: insets.bottom + 120 },
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={() => (
          <View style={styles.panel}>
            <View style={styles.separator} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.panel}>
            <EmptyState
              title="No transactions yet"
              message="Add your first income or expense to start tracking where your money goes."
            />
          </View>
        }
        ListFooterComponent={<View style={[styles.panel, styles.panelBottom]} />}
        renderItem={({ item, index }) => (
          <View style={styles.panel}>
            <TransactionItem
              title={item.title}
              category={item.category}
              amount={item.amount}
              type={item.type}
              time={timeFromId(item.id)}
              index={index}
              onDelete={() => deleteTransaction(item.id)}
            />
          </View>
        )}
      />

      <View
        style={[styles.fabWrap, { bottom: insets.bottom + spacing.xl }]}
        pointerEvents="box-none"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add transaction"
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
          onPress={() => openForm()}
        >
          <View style={styles.fabIcon}>
            <Ionicons name="add" size={20} color={colors.forest} />
          </View>

          <Text style={styles.fabText}>Add Transaction</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  list: {
    flex: 1,
  },

  transactionList: {
    paddingTop: spacing.xs,
  },

  stack: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },

  // Shared white surface that the transaction rows sit on, so header, rows,
  // separators and footer read as one continuous card.
  panel: {
    marginHorizontal: spacing.xl,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },

  panelTop: {
    marginTop: spacing["2xl"],
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    borderTopLeftRadius: radius["2xl"],
    borderTopRightRadius: radius["2xl"],
  },

  panelBottom: {
    height: spacing.xl,
    borderBottomLeftRadius: radius["2xl"],
    borderBottomRightRadius: radius["2xl"],
  },

  panelHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },

  sectionTitle: {
    ...typography.title,
    color: colors.textPrimary,
    flexShrink: 1,
  },

  countPill: {
    minWidth: 30,
    alignItems: "center",
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },

  countText: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.accentDeep,
  },

  panelHint: {
    ...typography.caption,
    color: colors.textMuted,
    paddingHorizontal: spacing.sm,
    marginTop: spacing.xs,
  },

  separator: {
    height: 1,
    marginHorizontal: spacing.sm,
    backgroundColor: colors.border,
  },

  fabWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },

  fab: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.forest,
    borderRadius: radius.pill,
    paddingLeft: spacing.sm,
    paddingRight: spacing["2xl"],
    paddingVertical: spacing.sm,
    ...shadows.floating,
  },

  fabPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.97 }],
  },

  fabIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.accentBright,
    alignItems: "center",
    justifyContent: "center",
  },

  fabText: {
    ...typography.body,
    fontWeight: "700",
    color: colors.onDark,
  },
});
