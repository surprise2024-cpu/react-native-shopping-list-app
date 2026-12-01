import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    clearShoppingStorage,
    loadShoppingItems,
    saveShoppingItems,
} from "./shoppingStorage";

import type { ShoppingItem } from "../types/shopping";

jest.mock("@react-native-async-storage/async-storage", () =>
  jest.requireActual(
    "@react-native-async-storage/async-storage/jest/async-storage-mock",
  ),
);

const mockItem: ShoppingItem = {
  id: "item-1",
  name: "Milk",
  quantity: 2,
  unitPrice: 18.99,
  purchased: false,
};

describe("shoppingStorage", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("returns an empty list when no saved data exists", async () => {
    const items = await loadShoppingItems();

    expect(items).toEqual([]);
  });

  test("saves shopping items to storage", async () => {
    await saveShoppingItems([mockItem]);

    const storedData = await AsyncStorage.getItem("@shoplify/shopping-items");

    expect(JSON.parse(storedData as string)).toEqual([mockItem]);
  });

  test("loads valid shopping items from storage", async () => {
    await saveShoppingItems([mockItem]);

    const items = await loadShoppingItems();

    expect(items).toEqual([mockItem]);
  });

  test("rejects invalid saved shopping data", async () => {
    await AsyncStorage.setItem(
      "@shoplify/shopping-items",
      JSON.stringify([
        {
          id: "item-1",
          name: "Milk",
          quantity: -2,
          unitPrice: 18.99,
          purchased: false,
        },
      ]),
    );

    const items = await loadShoppingItems();

    expect(items).toEqual([]);
  });

  test("handles malformed JSON safely", async () => {
    await AsyncStorage.setItem("@shoplify/shopping-items", "{invalid-json");

    const items = await loadShoppingItems();

    expect(items).toEqual([]);
  });

  test("clears saved shopping data", async () => {
    await saveShoppingItems([mockItem]);

    await clearShoppingStorage();

    const storedData = await AsyncStorage.getItem("@shoplify/shopping-items");

    expect(storedData).toBeNull();
  });
});
