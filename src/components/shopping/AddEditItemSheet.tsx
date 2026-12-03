import { useEffect, useState } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AddEditItemForm from "./AddEditItemForm";

import type { AppColors } from "../../constants/theme";
import { shoppingItemSchema } from "../../schemas/shopping";
import type { ShoppingItem, ShoppingItemInput } from "../../types/shopping";

interface AddEditItemSheetProps {
  visible: boolean;
  colors: AppColors;
  initialItem: ShoppingItem | null;
  onClose: () => void;
  onSubmit: (data: ShoppingItemInput) => void;
}

export default function AddEditItemSheet({
  visible,
  colors,
  initialItem,
  onClose,
  onSubmit,
}: AddEditItemSheetProps) {
  const isEditing = initialItem !== null;

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }

    const showSubscription = Keyboard.addListener(
      "keyboardDidShow",
      (event) => {
        setKeyboardHeight(event.endCoordinates.height);
      },
    );

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const screenHeight = Dimensions.get("screen").height;
  const availableHeight = Math.max(220, screenHeight - keyboardHeight - 48);
  const cardHeight = Math.min(520, availableHeight);

  function resetForm() {
    setName(initialItem?.name ?? "");
    setQuantity(initialItem?.quantity ?? 1);
    setPrice(
      initialItem?.unitPrice === null || initialItem?.unitPrice === undefined
        ? ""
        : initialItem.unitPrice.toString(),
    );
    setErrors({});
  }

  function handleClose() {
    Keyboard.dismiss();
    setKeyboardHeight(0);
    onClose();
  }

  function handleSubmit() {
    const parsedPrice =
      price.trim() === "" ? null : Number(price.replace(",", "."));

    const result = shoppingItemSchema.safeParse({
      name,
      quantity,
      unitPrice: parsedPrice,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = String(issue.path[0]);

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    Keyboard.dismiss();
    onSubmit(result.data);
  }

  function handleNameChange(value: string) {
    setName(value);
    setErrors((current) => ({ ...current, name: "" }));
  }

  function handlePriceChange(value: string) {
    setPrice(value);
    setErrors((current) => ({ ...current, unitPrice: "" }));
  }

  function handleQuantityChange(amount: number) {
    setQuantity((current) => Math.max(1, current + amount));
    setErrors((current) => ({ ...current, quantity: "" }));
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={handleClose}
      onShow={resetForm}
    >
      <View
        style={[
          styles.modalContainer,
          Platform.OS === "android" && { paddingBottom: keyboardHeight },
        ]}
      >
        <Pressable
          style={styles.overlay}
          onPress={handleClose}
          accessibilityLabel="Close item form"
          accessibilityRole="button"
        />

        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                height: cardHeight,
                maxHeight: cardHeight,
              },
            ]}
          >
            <View style={styles.header}>
              <View style={styles.headingContent}>
                <Text style={[styles.title, { color: colors.text }]}>
                  {isEditing ? "Edit Item" : "Add Item"}
                </Text>

                <Text
                  style={[styles.subtitle, { color: colors.secondaryText }]}
                >
                  {isEditing
                    ? "Update your shopping item."
                    : "Add something to your shopping list."}
                </Text>
              </View>

              <Pressable
                onPress={handleClose}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Close item form"
                style={styles.closeButton}
              >
                <Text
                  style={[styles.closeIcon, { color: colors.secondaryText }]}
                >
                  ×
                </Text>
              </Pressable>
            </View>

            <AddEditItemForm
              colors={colors}
              name={name}
              quantity={quantity}
              price={price}
              errors={errors}
              isEditing={isEditing}
              onNameChange={handleNameChange}
              onPriceChange={handlePriceChange}
              onQuantityChange={handleQuantityChange}
              onSubmit={handleSubmit}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
  },
  modalCard: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#888888",
    borderRadius: 22,
    padding: 22,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  headingContent: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -5,
    marginRight: -5,
  },
  closeIcon: {
    fontSize: 27,
    fontWeight: "400",
  },
});
