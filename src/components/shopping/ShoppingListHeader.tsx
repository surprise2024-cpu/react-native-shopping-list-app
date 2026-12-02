import { StyleSheet, Text, View } from "react-native";

import type { AppColors } from "../../constants/theme";

interface ShoppingListHeaderProps {
  colors: AppColors;
  estimatedTotal: number;
  itemCount: number;
}

export default function ShoppingListHeader({
  colors,
  estimatedTotal,
  itemCount,
}: ShoppingListHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={[styles.title, { color: colors.text }]}>
          My Shopping List
        </Text>

        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          Keep track of what you need.
        </Text>
      </View>

      <View style={[styles.totalCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.totalLabel, { color: colors.secondaryText }]}>
          Estimated total
        </Text>

        <Text style={[styles.total, { color: colors.text }]}>
          R{estimatedTotal.toFixed(2)}
        </Text>

        <Text
          style={[styles.totalDescription, { color: colors.secondaryText }]}
        >
          Includes all items with prices entered
        </Text>
      </View>

      <View style={styles.listHeading}>
        <Text style={[styles.listTitle, { color: colors.text }]}>
          Your items
        </Text>

        <Text style={[styles.itemCount, { color: colors.secondaryText }]}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 22,
  },
  heading: {
    gap: 5,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 14,
  },
  totalCard: {
    padding: 16,
    borderRadius: 14,
    gap: 5,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  total: {
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  totalDescription: {
    fontSize: 11,
  },
  listHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  itemCount: {
    fontSize: 12,
  },
});
