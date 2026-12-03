import { describe, expect, jest, test } from "@jest/globals";

import {
    loadShoppingItems,
    saveShoppingItems,
} from "../services/shoppingStorage";

import { addItem } from "../features/shopping/shoppingSlice";
import { showToast } from "../utils/toast";
import { hydrateShoppingStore, store } from "./store";

import type { ShoppingItem } from "../types/shopping";

// Keep the integration test independent of the UI toast library.
jest.mock("../utils/toast", () => ({
  showToast: jest.fn(),
}));

jest.mock("../services/shoppingStorage", () => ({
  loadShoppingItems: jest.fn(),
  saveShoppingItems: jest.fn(),
  clearShoppingStorage: jest.fn(),
}));

const mockLoadItems = jest.mocked(loadShoppingItems);
const mockSaveItems = jest.mocked(saveShoppingItems);
const mockShowToast = jest.mocked(showToast);

describe("shopping store integration", () => {
  test("protects saved data after failed hydration and persists after successful retry", async () => {
    const savedItems: ShoppingItem[] = [
      {
        id: "saved-1",
        name: "Milk",
        quantity: 2,
        unitPrice: 18.99,
        purchased: false,
      },
    ];

    // Simulate a storage read failure.
    mockLoadItems.mockRejectedValueOnce(new Error("Storage unavailable"));

    const firstAttempt = await hydrateShoppingStore();

    expect(firstAttempt).toBe(false);

    // Changes must not be saved before successful hydration.
    store.dispatch(
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockSaveItems).not.toHaveBeenCalled();

    // Simulate storage becoming available again.
    mockLoadItems.mockResolvedValueOnce(savedItems);
    mockSaveItems.mockResolvedValue(undefined);

    const retryAttempt = await hydrateShoppingStore();

    expect(retryAttempt).toBe(true);
    expect(store.getState().shopping.items).toEqual(savedItems);

    // Changes should now be persisted automatically.
    store.dispatch(
      addItem({
        name: "Eggs",
        quantity: 12,
        unitPrice: 45,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockSaveItems).toHaveBeenCalledWith(store.getState().shopping.items);

    expect(store.getState().shopping.items).toHaveLength(2);

    // Simulate a subsequent storage write failure.
    mockSaveItems.mockRejectedValueOnce(new Error("Storage write failed"));

    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    store.dispatch(
      addItem({
        name: "Yogurt",
        quantity: 1,
        unitPrice: 25,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    // The Redux state must remain available despite the failed write.
    expect(store.getState().shopping.items).toHaveLength(3);

    expect(
      store.getState().shopping.items.some((item) => item.name === "Yogurt"),
    ).toBe(true);

    // The user must be notified that saving failed.
    expect(mockShowToast).toHaveBeenCalledWith(
      "error",
      "Saving failed",
      "Your changes could not be saved to device storage.",
    );

    consoleErrorSpy.mockRestore();
  });

  test("prevents older writes from overwriting newer shopping list data", async () => {
    let resolveFirstWrite!: () => void;
    let resolveSecondWrite!: () => void;

    let persistedItems: ShoppingItem[] = [];

    // Exclude calls from the preceding integration scenario.
    mockSaveItems.mockClear();

    mockSaveItems
      .mockImplementationOnce((items) => {
        return new Promise<void>((resolve) => {
          resolveFirstWrite = () => {
            persistedItems = items;
            resolve();
          };
        });
      })
      .mockImplementationOnce((items) => {
        return new Promise<void>((resolve) => {
          resolveSecondWrite = () => {
            persistedItems = items;
            resolve();
          };
        });
      });

    // Start the first write and wait until it reaches storage.
    store.dispatch(
      addItem({
        name: "Rice",
        quantity: 1,
        unitPrice: 30,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockSaveItems).toHaveBeenCalledTimes(1);

    // Queue a newer write while the first one is still pending.
    store.dispatch(
      addItem({
        name: "Sugar",
        quantity: 2,
        unitPrice: 25,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    // The second write must wait for the first write to finish.
    expect(mockSaveItems).toHaveBeenCalledTimes(1);

    // Finish the first write.
    resolveFirstWrite();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // The queued second write should now start.
    expect(mockSaveItems).toHaveBeenCalledTimes(2);

    // Finish the second write.
    resolveSecondWrite();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Persisted data must match the latest Redux state.
    expect(persistedItems).toEqual(store.getState().shopping.items);
    expect(persistedItems.some((item) => item.name === "Rice")).toBe(true);
    expect(persistedItems.some((item) => item.name === "Sugar")).toBe(true);
  });
});
