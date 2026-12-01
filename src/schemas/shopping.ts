import { z } from "zod";

// Validates the information entered when adding or editing an item.
export const shoppingItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Item name is required")
    .max(60, "Item name cannot exceed 60 characters"),

  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .positive("Quantity must be greater than zero"),

  unitPrice: z.number().nonnegative("Price cannot be negative").nullable(),
});

// Reuse the schema to keep form input types consistent.
export type ShoppingItemFormData = z.infer<typeof shoppingItemSchema>;
