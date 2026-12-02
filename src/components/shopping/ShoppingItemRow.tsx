import { Check, Minus, MoreHorizontal, Plus } from "lucide-react-native";
import { useRef, type ComponentRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "../../constants/theme";
import type { ShoppingItem } from "../../types/shopping";
import type { MenuPosition } from "../common/ItemActionMenu";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  colors: AppColors;
  onToggle: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  onMenuPress: (position: MenuPosition) => void;
}

export default function ShoppingItemRow({
  item,
  colors,
  onToggle,
  onIncrement,
  onDecrement,
  onMenuPress,
}: ShoppingItemRowProps) {
  const menuButtonRef = useRef<ComponentRef<typeof View>>(null);

  function handleMenuPress() {
    menuButtonRef.current?.measureInWindow((x, y, width, height) => {
      onMenuPress({ x, y, width, height });
    });
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.checkbox,
          {
            borderColor: item.purchased ? colors.text : colors.border,
            backgroundColor: item.purchased ? colors.text : "transparent",
          },
        ]}
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${
          item.purchased ? "not purchased" : "purchased"
        }`}
      >
        {item.purchased && (
          <Check size={15} color={colors.background} strokeWidth={2.5} />
        )}
      </Pressable>

      <View style={styles.itemInfo}>
        <Text
          numberOfLines={2}
          style={[
            styles.itemName,
            {
              color: item.purchased ? colors.secondaryText : colors.text,
              textDecorationLine: item.purchased ? "line-through" : "none",
            },
          ]}
        >
          {item.name}
        </Text>

        <View style={styles.quantityControls}>
          <Pressable
            style={[styles.quantityButton, { borderColor: colors.border }]}
            onPress={onDecrement}
            accessibilityRole="button"
            accessibilityLabel={`Decrease ${item.name} quantity`}
          >
            <Minus size={13} color={colors.text} />
          </Pressable>

          <Text style={[styles.quantity, { color: colors.secondaryText }]}>
            {item.quantity}
          </Text>

          <Pressable
            style={[styles.quantityButton, { borderColor: colors.border }]}
            onPress={onIncrement}
            accessibilityRole="button"
            accessibilityLabel={`Increase ${item.name} quantity`}
          >
            <Plus size={13} color={colors.text} />
          </Pressable>
        </View>
      </View>

      {item.unitPrice !== null && (
        <Text
          style={[
            styles.price,
            {
              color: item.purchased ? colors.secondaryText : colors.text,
            },
          ]}
        >
          R{(item.unitPrice * item.quantity).toFixed(2)}
        </Text>
      )}

      <View ref={menuButtonRef} collapsable={false}>
        <Pressable
          style={styles.menuButton}
          onPress={handleMenuPress}
          accessibilityRole="button"
          accessibilityLabel={`More actions for ${item.name}`}
          hitSlop={8}
        >
          <MoreHorizontal size={22} color={colors.secondaryText} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  itemInfo: {
    flex: 1,
    minWidth: 0,
    gap: 8,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 20,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  quantityButton: {
    width: 26,
    height: 26,
    borderWidth: 1,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  quantity: {
    fontSize: 12,
    fontWeight: "500",
    minWidth: 12,
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    fontWeight: "600",
  },
  menuButton: {
    width: 28,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
});
