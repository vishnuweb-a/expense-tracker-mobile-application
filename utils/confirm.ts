import { Alert, Platform } from "react-native";

/**
 * Alert is not implemented by react-native-web, so the web build falls back to
 * window.confirm. Native keeps the standard destructive action sheet.
 */
export const confirmDestructive = (
  title: string,
  message: string,
  confirmLabel: string,
  onConfirm: () => void
) => {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined" && window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }

    return;
  }

  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: confirmLabel, style: "destructive", onPress: onConfirm },
  ]);
};
