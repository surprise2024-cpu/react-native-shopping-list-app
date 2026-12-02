import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

import ShoppingItemRow from "./ShoppingItemRow";

import type { AppColors } from "../../constants/theme";
import type { ShoppingItem } from "../../types/shopping";
import type { MenuPosition } from "../common/ItemActionMenu";

interface ShoppingItemListProps {
  items: ShoppingItem[];
  colors: AppColors;
  onToggle: (item: ShoppingItem) => void;
  onIncrement: (item: ShoppingItem) => void;
  onDecrement: (item: ShoppingItem) => void;
  onMenuPress: (item: ShoppingItem, position: MenuPosition) => void;
}

export default function ShoppingItemList({
  items,
  colors,
  onToggle,
  onIncrement,
  onDecrement,
  onMenuPress,
}: ShoppingItemListProps) {
  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, {
          sensitivity: "base",
        }),
      ),
    [items],
  );

  return (
    <View style={styles.itemList}>
      {sortedItems.map((item) => (
        <View
          key={item.id}
          style={[styles.itemContainer, { borderBottomColor: colors.border }]}
        >
          <ShoppingItemRow
            item={item}
            colors={colors}
            onToggle={() => onToggle(item)}
            onIncrement={() => onIncrement(item)}
            onDecrement={() => onDecrement(item)}
            onMenuPress={(position) => onMenuPress(item, position)}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  itemList: {
    gap: 0,
  },
  itemContainer: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
