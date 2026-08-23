import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Loader from "../components/loader";
import { colors } from "../theme";
import {
  TransactionProvider,
  useTransactions,
} from "../context/transactionContext";

// Keeps every screen behind the loader until the stored
// transactions have finished loading after a reload.
function RootNavigator() {
  const { isLoading } = useTransactions();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Stack
      screenOptions={{
        // Each screen draws its own header so the layout can match the design.
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: "slide_from_right",
      }}
    />
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <TransactionProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </TransactionProvider>
    </SafeAreaProvider>
  );
}
