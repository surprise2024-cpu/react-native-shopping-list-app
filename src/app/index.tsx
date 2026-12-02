import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import AppHeader from "../components/common/AppHeader";
import FloatingAddButton from "../components/common/FloatingAddButton";
import AddEditItemSheet from "../components/shopping/AddEditItemSheet";
import ShoppingItemRow from "../components/shopping/ShoppingItemRow";
import ShoppingListHeader from "../components/shopping/ShoppingListHeader";

import { darkColors, lightColors } from "../constants/theme";

import {
  addItem,
  deleteItem,
  togglePurchased,
  updateItem,
} from "../features/shopping/shoppingSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { ShoppingItem, ShoppingItemInput } from "../types/shopping";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.shopping.items);

  const isDark = useColorScheme() === "dark";
  const colors = isDark ? darkColors : lightColors;
  const insets = useSafeAreaInsets();

  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);

  // Sort items alphabetically without changing Redux state.
  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, {
          sensitivity: "base",
        }),
      ),
    [items],
  );

  // Calculate the estimated cost of all priced items.
  const estimatedTotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total +
          (item.unitPrice === null ? 0 : item.unitPrice * item.quantity),
        0,
      ),
    [items],
  );

  function handleIncrement(id: string) {
    const item = items.find((current) => current.id === id);

    if (!item) return;

    dispatch(
      updateItem({
        id,
        updates: {
          name: item.name,
          quantity: item.quantity + 1,
          unitPrice: item.unitPrice,
        },
      }),
    );
  }

  function handleDecrement(id: string) {
    const item = items.find((current) => current.id === id);

    if (!item) return;

    if (item.quantity === 1) {
      Alert.alert(
        "Remove item?",
        `Would you like to remove ${item.name} from your shopping list?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Remove",
            style: "destructive",
            onPress: () => dispatch(deleteItem(id)),
          },
        ],
      );

      return;
    }

    dispatch(
      updateItem({
        id,
        updates: {
          name: item.name,
          quantity: item.quantity - 1,
          unitPrice: item.unitPrice,
        },
      }),
    );
  }

  function handleSettings() {
    Alert.alert(
      "Appearance settings",
      "Appearance preferences will be available soon.",
    );
  }

  function handleAddItem() {
    setEditingItem(null);
    setIsSheetVisible(true);
  }

  function handleCloseSheet() {
    setIsSheetVisible(false);
    setEditingItem(null);
  }

  function handleSubmitItem(data: ShoppingItemInput) {
    if (editingItem) {
      dispatch(
        updateItem({
          id: editingItem.id,
          updates: data,
        }),
      );
    } else {
      dispatch(addItem(data));
    }

    handleCloseSheet();
  }

  function handleDeleteItem(item: ShoppingItem) {
    Alert.alert(
      "Delete item?",
      `Are you sure you want to remove ${item.name} from your shopping list?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => dispatch(deleteItem(item.id)),
        },
      ],
    );
  }

  function handleItemMenu(item: ShoppingItem) {
    Alert.alert(item.name, "Choose an action", [
      {
        text: "Edit",
        onPress: () => {
          setEditingItem(item);
          setIsSheetVisible(true);
        },
      },
      {
        text: "Duplicate",
        onPress: () => {
          dispatch(
            addItem({
              name: item.name,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
            }),
          );
        },
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => handleDeleteItem(item),
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  }

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      <View style={styles.header}>
        <AppHeader colors={colors} onSettingsPress={handleSettings} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ShoppingListHeader
          colors={colors}
          estimatedTotal={estimatedTotal}
          itemCount={items.length}
        />

        {sortedItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Your list is empty
            </Text>

            <Text
              style={[styles.emptyDescription, { color: colors.secondaryText }]}
            >
              Add your first item and start organising your shopping.
            </Text>

            <Pressable
              onPress={handleAddItem}
              accessibilityRole="button"
              accessibilityLabel="Add your first shopping item"
              hitSlop={8}
            >
              <Text style={[styles.emptyAction, { color: colors.text }]}>
                Add Item
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.itemList}>
            {sortedItems.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.itemContainer,
                  { borderBottomColor: colors.border },
                ]}
              >
                <ShoppingItemRow
                  item={item}
                  colors={colors}
                  onToggle={() => dispatch(togglePurchased(item.id))}
                  onIncrement={() => handleIncrement(item.id)}
                  onDecrement={() => handleDecrement(item.id)}
                  onMenuPress={() => handleItemMenu(item)}
                />
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.floatingButton,
          { bottom: Math.max(insets.bottom, 16) + 12 },
        ]}
      >
        <FloatingAddButton colors={colors} onPress={handleAddItem} />
      </View>

      <AddEditItemSheet
        visible={isSheetVisible}
        colors={colors}
        initialItem={editingItem}
        onClose={handleCloseSheet}
        onSubmit={handleSubmitItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingBottom: 110,
    gap: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
  emptyAction: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 8,
    textDecorationLine: "underline",
  },
  itemList: {
    gap: 0,
  },
  itemContainer: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  floatingButton: {
    position: "absolute",
    right: 22,
  },
});
