import { describe, expect, test } from "@jest/globals";

import shoppingReducer, {
  addItem,
  clearPurchased,
  deleteItem,
  togglePurchased,
  updateItem,
} from "@/features/shopping/shoppingSlice";

describe("shoppingSlice", () => {
  test("starts with an empty shopping list", () => {
    const state = shoppingReducer(undefined, { type: "unknown" });

    expect(state.items).toEqual([]);
  });

  test("adds a new shopping item with a unique ID", () => {
    const state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 2,
        unitPrice: 18.99,
      }),
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe("Milk");
    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].id).toBeTruthy();
    expect(state.items[0].purchased).toBe(false);
  });

  test("updates an existing shopping item", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: 18.99,
      }),
    );

    const itemId = state.items[0].id;

    state = shoppingReducer(
      state,
      updateItem({
        id: itemId,
        updates: {
          name: "Full Cream Milk",
          quantity: 2,
          unitPrice: 20.99,
        },
      }),
    );

    expect(state.items[0].name).toBe("Full Cream Milk");
    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].unitPrice).toBe(20.99);
  });

  test("preserves purchased status when updating item details", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: 18.99,
      }),
    );

    const itemId = state.items[0].id;

    state = shoppingReducer(state, togglePurchased(itemId));

    state = shoppingReducer(
      state,
      updateItem({
        id: itemId,
        updates: {
          name: "Full Cream Milk",
          quantity: 2,
          unitPrice: 20.99,
        },
      }),
    );

    expect(state.items[0].purchased).toBe(true);
  });

  test("deletes an item using its ID", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    const itemId = state.items[0].id;

    state = shoppingReducer(state, deleteItem(itemId));

    expect(state.items).toHaveLength(0);
  });

  test("does not change the list when deleting an unknown ID", () => {
    const state = shoppingReducer(
      undefined,
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    const result = shoppingReducer(state, deleteItem("missing-id"));

    expect(result).toEqual(state);
  });

  test("toggles an item's purchased status", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Eggs",
        quantity: 12,
        unitPrice: 45,
      }),
    );

    const itemId = state.items[0].id;

    state = shoppingReducer(state, togglePurchased(itemId));

    expect(state.items[0].purchased).toBe(true);

    state = shoppingReducer(state, togglePurchased(itemId));

    expect(state.items[0].purchased).toBe(false);
  });

  test("does not change the list when toggling an unknown ID", () => {
    const state = shoppingReducer(
      undefined,
      addItem({
        name: "Eggs",
        quantity: 12,
        unitPrice: 45,
      }),
    );

    const result = shoppingReducer(state, togglePurchased("missing-id"));

    expect(result).toEqual(state);
  });

  test("clears purchased items but keeps remaining items", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: null,
      }),
    );

    state = shoppingReducer(
      state,
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    const purchasedItemId = state.items[0].id;

    state = shoppingReducer(state, togglePurchased(purchasedItemId));

    state = shoppingReducer(state, clearPurchased());

    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe("Bread");
  });

  test("does not change an empty list when clearing purchased items", () => {
    const state = shoppingReducer(undefined, clearPurchased());

    expect(state.items).toEqual([]);
  });

  test("keeps all items when none have been purchased", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: null,
      }),
    );

    state = shoppingReducer(
      state,
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    const result = shoppingReducer(state, clearPurchased());

    expect(result.items).toHaveLength(2);
  });

  test("does not change the list when updating an unknown ID", () => {
    const initialState = shoppingReducer(undefined, { type: "unknown" });

    const state = shoppingReducer(
      initialState,
      updateItem({
        id: "missing-id",
        updates: {
          name: "Milk",
          quantity: 1,
          unitPrice: null,
        },
      }),
    );

    expect(state).toEqual(initialState);
  });

  test("generates different IDs for separate items", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: null,
      }),
    );

    state = shoppingReducer(
      state,
      addItem({
        name: "Bread",
        quantity: 1,
        unitPrice: null,
      }),
    );

    expect(state.items[0].id).not.toBe(state.items[1].id);
  });

  test("allows different items to have the same name", () => {
    let state = shoppingReducer(
      undefined,
      addItem({
        name: "Milk",
        quantity: 1,
        unitPrice: null,
      }),
    );

    state = shoppingReducer(
      state,
      addItem({
        name: "Milk",
        quantity: 2,
        unitPrice: 18.99,
      }),
    );

    expect(state.items).toHaveLength(2);
    expect(state.items[0].name).toBe(state.items[1].name);
    expect(state.items[0].id).not.toBe(state.items[1].id);
  });
});
