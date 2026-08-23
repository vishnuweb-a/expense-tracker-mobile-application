import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../components/Button";
import CategoryChip from "../components/CategoryChip";
import Header from "../components/header";
import TransactionTypeSelector from "../components/TransactionTypeSelector";
import { CATEGORIES } from "../constants/categories";
import { useTransactions } from "../context/transactionContext";
import { colors, radius, shadows, spacing, typography } from "../theme";
import { CURRENCY_SYMBOL } from "../utils/format";

const categories = [...CATEGORIES];

const AddTransaction = () => {
  const { addTransaction } = useTransactions();
  const insets = useSafeAreaInsets();

  // The dashboard shortcuts can preselect the type; the form still defaults
  // to an expense when opened directly.
  const params = useLocalSearchParams<{ type?: string }>();
  const initialType = params.type === "income" ? "income" : "expense";

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">(initialType);
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");
  const [titleFocused, setTitleFocused] = useState(false);
  const handleSubmit = () => {
    setError("");

    if (!title.trim()) {
      setError("Please enter a title");
      return;
    }

    if (!amount.trim()) {
      setError("Please enter an amount");
      return;
    }

    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    addTransaction({
      id: Date.now().toString(),
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
    });

    router.back();
  };
  return (
    <KeyboardAvoidingView
      style={[styles.screen, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <Header
        title="Add Transaction"
        subtitle="Record where your money moved"
        onBack={() => router.back()}
        showAvatar={false}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing["4xl"] },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount</Text>

          <View style={styles.amountRow}>
            <Text style={styles.currency}>{CURRENCY_SYMBOL}</Text>

            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor="rgba(255, 255, 255, 0.35)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              accessibilityLabel="Amount"
              selectionColor={colors.accentBright}
              maxLength={12}
            />
          </View>

          <Text style={styles.amountHint}>
            {type === "income" ? "Added to your balance" : "Deducted from your balance"}
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Type</Text>

          <TransactionTypeSelector value={type} onChange={setType} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Title</Text>

          <TextInput
            style={[styles.input, titleFocused && styles.inputFocused]}
            placeholder="e.g. Groceries, Salary, Metro card"
            placeholderTextColor={colors.textMuted}
            value={title}
            onChangeText={setTitle}
            onFocus={() => setTitleFocused(true)}
            onBlur={() => setTitleFocused(false)}
            accessibilityLabel="Transaction title"
            returnKeyType="done"
            selectionColor={colors.accent}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>

          <View style={styles.categoryContainer}>
            {categories.map((item) => (
              <CategoryChip
                key={item}
                label={item}
                selected={category === item}
                onPress={() => setCategory(item)}
              />
            ))}
          </View>
        </View>

        {error ? (
          <View style={styles.errorBox} accessibilityLiveRegion="polite">
            <Ionicons name="alert-circle" size={16} color={colors.danger} />

            <Text style={styles.error}>{error}</Text>
          </View>
        ) : null}

        <Button
          label="Add Transaction"
          icon="checkmark"
          onPress={handleSubmit}
          style={styles.submitButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddTransaction;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scroll: {
    flex: 1,
  },

  content: {
    paddingHorizontal: spacing.xl,
    gap: spacing["2xl"],
  },

  // The amount is the primary input, so it gets the dark hero treatment.
  amountCard: {
    backgroundColor: colors.forest,
    borderRadius: radius["2xl"],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    gap: spacing.sm,
    ...shadows.raised,
  },

  amountLabel: {
    ...typography.overline,
    color: colors.onDarkMuted,
  },

  amountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  currency: {
    ...typography.amountLarge,
    color: colors.accentBright,
  },

  amountInput: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    ...typography.display,
    fontSize: 40,
    lineHeight: 48,
    color: colors.onDark,
  },

  amountHint: {
    ...typography.caption,
    color: colors.onDarkMuted,
  },

  field: {
    gap: spacing.md,
  },

  label: {
    ...typography.label,
    color: colors.textSecondary,
  },

  input: {
    minHeight: 54,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
  },

  inputFocused: {
    borderColor: colors.accent,
    backgroundColor: colors.surface,
    ...shadows.card,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm + 2,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },

  error: {
    ...typography.caption,
    color: colors.danger,
    flexShrink: 1,
  },

  submitButton: {
    marginTop: spacing.xs,
  },
});
