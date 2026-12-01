import {
    configureStore,
    createListenerMiddleware,
    isAnyOf,
} from "@reduxjs/toolkit";

import shoppingReducer, {
    addItem,
    clearPurchased,
    deleteItem,
    setItems,
    togglePurchased,
    updateItem,
} from "../features/shopping/shoppingSlice";

import {
    loadShoppingItems,
    saveShoppingItems,
} from "../services/shoppingStorage";

// Tracks whether saved shopping items have finished loading.
let isHydrated = false;

// Create middleware to save shopping changes automatically.
const shoppingListener = createListenerMiddleware();

shoppingListener.startListening({
  matcher: isAnyOf(
    addItem,
    updateItem,
    deleteItem,
    togglePurchased,
    clearPurchased,
    setItems,
  ),
  effect: async (_action, listenerApi) => {
    // Never save until the initial loading process is complete.
    if (!isHydrated) {
      return;
    }

    const state = listenerApi.getState() as RootState;

    try {
      await saveShoppingItems(state.shopping.items);
    } catch (error) {
      console.error("Failed to save shopping items:", error);
    }
  },
});

// Register the shopping reducer and persistence middleware.
export const store = configureStore({
  reducer: {
    shopping: shoppingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(shoppingListener.middleware),
});

// Load saved shopping items before enabling automatic saving.
export async function hydrateShoppingStore(): Promise<void> {
  try {
    const savedItems = await loadShoppingItems();

    store.dispatch(setItems(savedItems));
  } catch (error) {
    console.error("Failed to load shopping items:", error);
  } finally {
    isHydrated = true;
  }
}

// Export types for use throughout the application.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
