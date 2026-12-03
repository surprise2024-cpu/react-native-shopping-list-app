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

import { showToast } from "../utils/toast";

// Persistence stays disabled until saved items load successfully.
let isHydrated = false;

// Queue storage writes to prevent older data overwriting newer data.
let persistenceQueue: Promise<void> = Promise.resolve();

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
    if (!isHydrated) {
      return;
    }

    const items = (listenerApi.getState() as RootState).shopping.items;

    persistenceQueue = persistenceQueue.then(async () => {
      try {
        await saveShoppingItems(items);
      } catch (error) {
        console.error("Failed to save shopping items:", error);

        showToast(
          "error",
          "Saving failed",
          "Your changes could not be saved to device storage.",
        );
      }
    });

    await persistenceQueue;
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

// Load saved items before enabling automatic persistence.
export async function hydrateShoppingStore(): Promise<boolean> {
  if (isHydrated) {
    return true;
  }

  try {
    const savedItems = await loadShoppingItems();

    store.dispatch(setItems(savedItems));

    // Enable persistence only after loading succeeds.
    isHydrated = true;

    return true;
  } catch (error) {
    console.error("Failed to load shopping items:", error);

    return false;
  }
}

// Export types for use throughout the application.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
