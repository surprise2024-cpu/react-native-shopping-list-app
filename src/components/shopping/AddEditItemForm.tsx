import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import type { AppColors } from "../../constants/theme";

interface AddEditItemFormProps {
  colors: AppColors;
  name: string;
  quantity: number;
  price: string;
  errors: Record<string, string>;
  isEditing: boolean;
  onNameChange: (value: string) => void;
  onPriceChange: (value: string) => void;
  onQuantityChange: (amount: number) => void;
  onSubmit: () => void;
}

export default function AddEditItemForm({
  colors,
  name,
  quantity,
  price,
  errors,
  isEditing,
  onNameChange,
  onPriceChange,
  onQuantityChange,
  onSubmit,
}: AddEditItemFormProps) {
  const inputStyle = [
    styles.input,
    {
      color: colors.text,
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];

  return (
    <ScrollView
      style={styles.formScroll}
      contentContainerStyle={styles.form}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>Item name</Text>

        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={onNameChange}
          placeholder="e.g. Milk"
          placeholderTextColor={colors.mutedText}
          maxLength={60}
          autoCapitalize="sentences"
          returnKeyType="next"
          accessibilityLabel="Item name"
        />

        {errors.name ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {errors.name}
          </Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>Quantity</Text>

        <View
          style={[
            styles.quantityContainer,
            {
              borderColor: colors.border,
              backgroundColor: colors.surface,
            },
          ]}
        >
          <Pressable
            style={styles.quantityButton}
            onPress={() => onQuantityChange(-1)}
            accessibilityRole="button"
            accessibilityLabel="Decrease quantity"
            accessibilityHint={`Current quantity: ${quantity}`}
          >
            <Text style={[styles.quantitySymbol, { color: colors.text }]}>
              −
            </Text>
          </Pressable>

          <Text
            style={[styles.quantityValue, { color: colors.text }]}
            accessibilityLabel={`Quantity ${quantity}`}
          >
            {quantity}
          </Text>

          <Pressable
            style={styles.quantityButton}
            onPress={() => onQuantityChange(1)}
            accessibilityRole="button"
            accessibilityLabel="Increase quantity"
            accessibilityHint={`Current quantity: ${quantity}`}
          >
            <Text style={[styles.quantitySymbol, { color: colors.text }]}>
              +
            </Text>
          </Pressable>
        </View>

        {errors.quantity ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {errors.quantity}
          </Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>
          Unit price (optional)
        </Text>

        <TextInput
          style={inputStyle}
          value={price}
          onChangeText={onPriceChange}
          placeholder="R 0.00"
          placeholderTextColor={colors.mutedText}
          keyboardType="decimal-pad"
          accessibilityLabel="Unit price in rand"
        />

        {errors.unitPrice ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {errors.unitPrice}
          </Text>
        ) : null}
      </View>

      <Pressable
        style={[styles.submitButton, { backgroundColor: colors.primary }]}
        onPress={onSubmit}
        accessibilityRole="button"
        accessibilityLabel={isEditing ? "Save changes" : "Add to list"}
      >
        <Text style={[styles.submitText, { color: colors.primaryText }]}>
          {isEditing ? "Save Changes" : "Add to List"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  formScroll: {
    flex: 1,
    minHeight: 0,
  },
  form: {
    flexGrow: 1,
    gap: 22,
    paddingBottom: 12,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  error: {
    color: "#888888",
    fontSize: 12,
  },
  quantityContainer: {
    height: 52,
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantityButton: {
    width: 54,
    height: "100%",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  quantitySymbol: {
    fontSize: 24,
    fontWeight: "500",
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  submitButton: {
    height: 52,
    borderRadius: 50,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  submitText: {
    fontSize: 15,
    fontWeight: "700",
  },
});
