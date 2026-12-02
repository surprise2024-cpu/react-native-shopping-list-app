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
import ConfirmModal from "../components/common/ConfirmModal";
import FloatingAddButton from "../components/common/FloatingAddButton";
import ItemActionMenu from "../components/common/ItemActionMenu";
import AddEditItemSheet from "../components/shopping/AddEditItemSheet";
import ShoppingItemList from "../components/shopping/ShoppingItemList";
import ShoppingListHeader from "../components/shopping/ShoppingListHeader";

import { darkColors, lightColors } from "../constants/theme";
import {
  addItem,
  togglePurchased,
  updateItem,
} from "../features/shopping/shoppingSlice";

import useClearPurchased from "../features/shopping/useClearPurchased";
import useItemActions from "../features/shopping/useItemActions";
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

  const {
    menuItem,
    menuPosition,
    confirmationItem,
    openMenu,
    closeMenu,
    editMenuItem,
    duplicateMenuItem,
    requestDelete,
    deleteMenuItem,
    closeConfirmation: closeDeleteConfirmation,
    confirmDelete,
  } = useItemActions({
    onEditItem: (item) => {
      setEditingItem(item);
      setIsSheetVisible(true);
    },
  });

  const {
    purchasedCount,
    isConfirmationVisible: isClearConfirmationVisible,
    requestClearPurchased,
    closeConfirmation: closeClearConfirmation,
    confirmClearPurchased,
  } = useClearPurchased();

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

  function handleIncrement(item: ShoppingItem) {
    dispatch(
      updateItem({
        id: item.id,
        updates: {
          name: item.name,
          quantity: item.quantity + 1,
          unitPrice: item.unitPrice,
        },
      }),
    );
  }

  function handleDecrement(item: ShoppingItem) {
    if (item.quantity === 1) {
      requestDelete(item);
      return;
    }

    dispatch(
      updateItem({
        id: item.id,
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

  function handleCloseConfirmation() {
    closeDeleteConfirmation();
    closeClearConfirmation();
  }

  const isClearConfirmation = isClearConfirmationVisible;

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
          purchasedCount={purchasedCount}
          onClearPurchased={requestClearPurchased}
        />

        {items.length === 0 ? (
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
          <ShoppingItemList
            items={items}
            colors={colors}
            onToggle={(item) => dispatch(togglePurchased(item.id))}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onMenuPress={openMenu}
          />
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

      <ItemActionMenu
        visible={menuItem !== null && menuPosition !== null}
        position={menuPosition}
        colors={colors}
        onClose={closeMenu}
        onEdit={editMenuItem}
        onDuplicate={duplicateMenuItem}
        onDelete={deleteMenuItem}
      />

      <ConfirmModal
        visible={confirmationItem !== null || isClearConfirmationVisible}
        colors={colors}
        title={isClearConfirmation ? "Clear purchased items?" : "Remove item?"}
        description={
          isClearConfirmation
            ? `Remove all ${purchasedCount} purchased items from your shopping list?`
            : confirmationItem
              ? `Would you like to remove ${confirmationItem.name} from your shopping list?`
              : ""
        }
        confirmLabel={isClearConfirmation ? "Clear items" : "Remove"}
        destructive
        onClose={handleCloseConfirmation}
        onConfirm={isClearConfirmation ? confirmClearPurchased : confirmDelete}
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
  floatingButton: {
    position: "absolute",
    right: 22,
  },
});
