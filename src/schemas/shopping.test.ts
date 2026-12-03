import { describe, expect, test } from "@jest/globals";
import { shoppingItemSchema } from "./shopping";

describe("shoppingItemSchema", () => {
  test("accepts valid shopping item data", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Milk",
      quantity: 2,
      unitPrice: 18.99,
    });

    expect(result.success).toBe(true);
  });

  test("accepts an item without a unit price", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Bread",
      quantity: 1,
      unitPrice: null,
    });

    expect(result.success).toBe(true);
  });

  test("trims whitespace from item names", () => {
    const result = shoppingItemSchema.safeParse({
      name: "  Apples  ",
      quantity: 3,
      unitPrice: null,
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.name).toBe("Apples");
    }
  });

  test("rejects an empty item name", () => {
    const result = shoppingItemSchema.safeParse({
      name: "",
      quantity: 1,
      unitPrice: null,
    });

    expect(result.success).toBe(false);
  });

  test("rejects whitespace-only item names", () => {
    const result = shoppingItemSchema.safeParse({
      name: "   ",
      quantity: 1,
      unitPrice: null,
    });

    expect(result.success).toBe(false);
  });

  test("accepts item names containing exactly 60 characters", () => {
    const result = shoppingItemSchema.safeParse({
      name: "A".repeat(60),
      quantity: 1,
      unitPrice: null,
    });

    expect(result.success).toBe(true);
  });

  test("rejects item names longer than 60 characters", () => {
    const result = shoppingItemSchema.safeParse({
      name: "A".repeat(61),
      quantity: 1,
      unitPrice: null,
    });

    expect(result.success).toBe(false);
  });

  test("rejects zero or negative quantities", () => {
    [0, -1].forEach((quantity) => {
      const result = shoppingItemSchema.safeParse({
        name: "Eggs",
        quantity,
        unitPrice: null,
      });

      expect(result.success).toBe(false);
    });
  });

  test("rejects decimal quantities", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Eggs",
      quantity: 1.5,
      unitPrice: null,
    });

    expect(result.success).toBe(false);
  });

  test("rejects non-numeric quantities", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Eggs",
      quantity: "2",
      unitPrice: null,
    });

    expect(result.success).toBe(false);
  });

  test("accepts a zero unit price", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Free sample",
      quantity: 1,
      unitPrice: 0,
    });

    expect(result.success).toBe(true);
  });

  test("rejects negative unit prices", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Coffee",
      quantity: 1,
      unitPrice: -10,
    });

    expect(result.success).toBe(false);
  });

  test("rejects non-numeric unit prices", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Coffee",
      quantity: 1,
      unitPrice: "18.99",
    });

    expect(result.success).toBe(false);
  });

  test("rejects missing required fields", () => {
    const result = shoppingItemSchema.safeParse({
      name: "Milk",
    });

    expect(result.success).toBe(false);
  });
});
