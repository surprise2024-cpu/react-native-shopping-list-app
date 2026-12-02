import { AlertCircle, Check, Info, Trash2 } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import type { ToastConfig } from "react-native-toast-message";

type ToastVariant = "success" | "error" | "info" | "delete";

interface ShoplifyToastProps {
  text1?: string;
  text2?: string;
  variant: ToastVariant;
}

function ToastCard({ text1, text2, variant }: ShoplifyToastProps) {
  const icons = {
    success: Check,
    error: AlertCircle,
    info: Info,
    delete: Trash2,
  };

  const Icon = icons[variant];

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon size={20} color="#FFFFFF" strokeWidth={2.2} />
      </View>

      <View style={styles.content}>
        {text1 ? <Text style={styles.title}>{text1}</Text> : null}

        {text2 ? <Text style={styles.message}>{text2}</Text> : null}
      </View>
    </View>
  );
}

const toastConfig: ToastConfig = {
  success: ({ text1, text2 }) => (
    <ToastCard text1={text1} text2={text2} variant="success" />
  ),

  error: ({ text1, text2 }) => (
    <ToastCard text1={text1} text2={text2} variant="error" />
  ),

  info: ({ text1, text2 }) => (
    <ToastCard text1={text1} text2={text2} variant="info" />
  ),

  delete: ({ text1, text2 }) => (
    <ToastCard text1={text1} text2={text2} variant="delete" />
  ),
};

export default toastConfig;

const styles = StyleSheet.create({
  container: {
    width: "90%",
    minHeight: 66,
    backgroundColor: "#222222",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    elevation: 6,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#444444",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  message: {
    color: "#CCCCCC",
    fontSize: 12,
    lineHeight: 17,
  },
});
