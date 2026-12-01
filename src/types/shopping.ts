// Represents an item saved in the shopping list.
export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number | null;
  purchased: boolean;
}

// Represents the information needed to add or edit an item.
export type ShoppingItemInput = Pick<
  ShoppingItem,
  "name" | "quantity" | "unitPrice"
>;
