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

describe("shoppingStorage failure handling", () => {
  beforeEach(async () => {
    jest.restoreAllMocks();
    await AsyncStorage.clear();
  });

  test("propagates storage read failures", async () => {
    jest
      .spyOn(AsyncStorage, "getItem")
      .mockRejectedValue(new Error("Storage read failed"));

    await expect(loadShoppingItems()).rejects.toThrow("Storage read failed");
  });

  test("propagates storage write failures", async () => {
    jest
      .spyOn(AsyncStorage, "setItem")
      .mockRejectedValue(new Error("Storage write failed"));

    await expect(saveShoppingItems([mockItem])).rejects.toThrow(
      "Storage write failed",
    );
  });

  test("propagates storage removal failures", async () => {
    jest
      .spyOn(AsyncStorage, "removeItem")
      .mockRejectedValue(new Error("Storage removal failed"));

    await expect(clearShoppingStorage()).rejects.toThrow(
      "Storage removal failed",
    );
  });
});
