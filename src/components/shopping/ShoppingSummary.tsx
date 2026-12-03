import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "../../constants/theme";

interface ShoppingSummaryProps {
  colors: AppColors;
  estimatedTotal: number;
  itemCount: number;
  purchasedCount: number;
  onClearPurchased: () => void;
}

export default function ShoppingSummary({
  colors,
  estimatedTotal,
  itemCount,
  purchasedCount,
  onClearPurchased,
}: ShoppingSummaryProps) {
  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.topRow}>
        <View style={styles.totalSection}>
          <Text style={[styles.totalLabel, { color: colors.secondaryText }]}>
            Estimated total
          </Text>

          <Text style={[styles.total, { color: colors.text }]}>
            R{estimatedTotal.toFixed(2)}
          </Text>
        </View>

        <View style={styles.countSection}>
          <Text style={[styles.itemCount, { color: colors.text }]}>
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </Text>

          <Text
            style={[styles.purchasedCount, { color: colors.secondaryText }]}
          >
            {purchasedCount} purchased
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Text style={[styles.description, { color: colors.secondaryText }]}>
          Includes items with prices entered
        </Text>

        {purchasedCount > 0 && (
          <Pressable
            onPress={onClearPurchased}
            style={styles.clearButton}
            accessibilityRole="button"
            accessibilityLabel={`Clear ${purchasedCount} purchased items`}
          >
            <Text style={[styles.clearAction, { color: colors.text }]}>
              Clear purchased
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 14,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  totalSection: {
    flex: 1,
    gap: 4,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  total: {
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  countSection: {
    alignItems: "flex-end",
    gap: 5,
  },
  itemCount: {
    fontSize: 14,
    fontWeight: "700",
  },
  purchasedCount: {
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  description: {
    fontSize: 11,
    flexShrink: 1,
  },
  clearButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  clearAction: {
    fontSize: 12,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
