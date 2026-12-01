import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import type { ShoppingItem, ShoppingItemInput } from "../../types/shopping";

interface ShoppingState {
  items: ShoppingItem[];
}

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    // Restore saved shopping items from device storage.
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },

    // Add a new item and generate its unique ID.
    addItem: {
      reducer: (state, action: PayloadAction<ShoppingItem>) => {
        state.items.push(action.payload);
      },
      prepare: (item: ShoppingItemInput) => ({
        payload: {
          id: nanoid(),
          ...item,
          purchased: false,
        },
      }),
    },

    // Update an existing item's information.
    updateItem: (
      state,
      action: PayloadAction<{
        id: string;
        updates: ShoppingItemInput;
      }>,
    ) => {
      const item = state.items.find(
        (currentItem) => currentItem.id === action.payload.id,
      );

      if (item) {
        Object.assign(item, action.payload.updates);
      }
    },

    // Remove an item using its unique ID.
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    // Toggle an item's purchased status.
    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (currentItem) => currentItem.id === action.payload,
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },

    // Remove all items that have already been purchased.
    clearPurchased: (state) => {
      state.items = state.items.filter((item) => !item.purchased);
    },
  },
});

export const {
  setItems,
  addItem,
  updateItem,
  deleteItem,
  togglePurchased,
  clearPurchased,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
