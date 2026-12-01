import AsyncStorage from "@react-native-async-storage/async-storage";
import { z } from "zod";

import type { ShoppingItem } from "../types/shopping";

// The key used to identify Shoplify's saved shopping list.
const SHOPPING_STORAGE_KEY = "@shoplify/shopping-items";

// Validates the complete structure of a saved shopping item.
const storedShoppingItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(60),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative().nullable(),
  purchased: z.boolean(),
});

// Validates the complete saved shopping list.
const storedShoppingListSchema = z.array(storedShoppingItemSchema);

/**
 * Loads and validates the saved shopping list.
 * Returns an empty list when no saved data exists.
 */
export async function loadShoppingItems(): Promise<ShoppingItem[]> {
  const storedItems = await AsyncStorage.getItem(SHOPPING_STORAGE_KEY);

  if (!storedItems) {
    return [];
  }

  try {
    const parsedItems: unknown = JSON.parse(storedItems);
    const result = storedShoppingListSchema.safeParse(parsedItems);

    if (!result.success) {
      console.error("Saved shopping data is invalid:", result.error);
      return [];
    }

    return result.data;
  } catch (error) {
    console.error("Failed to read saved shopping data:", error);
    return [];
  }
}

/**
 * Saves the shopping list to device storage.
 */
export async function saveShoppingItems(items: ShoppingItem[]): Promise<void> {
  await AsyncStorage.setItem(SHOPPING_STORAGE_KEY, JSON.stringify(items));
}

/**
 * Removes the saved shopping list from device storage.
 */
export async function clearShoppingStorage(): Promise<void> {
  await AsyncStorage.removeItem(SHOPPING_STORAGE_KEY);
}
