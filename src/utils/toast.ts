import Toast from "react-native-toast-message";

export type ToastType = "success" | "error" | "info" | "delete";

export function showToast(type: ToastType, title: string, message?: string) {
  Toast.show({
    type,
    text1: title,
    text2: message,
    position: "top",
    visibilityTime: 2800,
    topOffset: 60,
    autoHide: true,
  });
}

export function hideToast() {
  Toast.hide();
}
