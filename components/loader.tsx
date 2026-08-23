import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme";

type LoaderProps = {
  message?: string;
};

const Loader = ({ message = "Getting your transactions ready…" }: LoaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.mark}>
        <Ionicons name="wallet" size={28} color={colors.accentBright} />
      </View>

      <ActivityIndicator size="small" color={colors.accentDeep} />

      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing["3xl"],
    gap: spacing.xl,
    backgroundColor: colors.background,
  },

  mark: {
    width: 68,
    height: 68,
    borderRadius: radius.xl,
    backgroundColor: colors.forest,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.raised,
  },

  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
  },
});
