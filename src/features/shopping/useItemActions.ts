import { useState } from "react";

import type { MenuPosition } from "../../components/common/ItemActionMenu";
import { useAppDispatch } from "../../store/hooks";
import type { ShoppingItem } from "../../types/shopping";
import { addItem, deleteItem } from "./shoppingSlice";

interface UseItemActionsProps {
  onEditItem: (item: ShoppingItem) => void;
}

export default function useItemActions({ onEditItem }: UseItemActionsProps) {
  const dispatch = useAppDispatch();

  const [menuItem, setMenuItem] = useState<ShoppingItem | null>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const [confirmationItem, setConfirmationItem] = useState<ShoppingItem | null>(
    null,
  );

  function openMenu(item: ShoppingItem, position: MenuPosition) {
    setMenuItem(item);
    setMenuPosition(position);
  }

  function closeMenu() {
    setMenuItem(null);
    setMenuPosition(null);
  }

  function editMenuItem() {
    if (!menuItem) return;

    const item = menuItem;
    closeMenu();
    onEditItem(item);
  }

  function duplicateMenuItem() {
    if (!menuItem) return;

    dispatch(
      addItem({
        name: menuItem.name,
        quantity: menuItem.quantity,
        unitPrice: menuItem.unitPrice,
      }),
    );

    closeMenu();
  }

  function requestDelete(item: ShoppingItem) {
    closeMenu();
    setConfirmationItem(item);
  }

  function deleteMenuItem() {
    if (!menuItem) return;

    requestDelete(menuItem);
  }

  function closeConfirmation() {
    setConfirmationItem(null);
  }

  function confirmDelete() {
    if (!confirmationItem) return;

    dispatch(deleteItem(confirmationItem.id));
    closeConfirmation();
  }

  return {
    menuItem,
    menuPosition,
    confirmationItem,
    openMenu,
    closeMenu,
    editMenuItem,
    duplicateMenuItem,
    requestDelete,
    deleteMenuItem,
    closeConfirmation,
    confirmDelete,
  };
}
