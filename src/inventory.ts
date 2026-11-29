export interface Inventory { readonly items: Readonly<Record<string, number>> }
export const addItem = (inventory: Inventory, itemId: string, quantity = 1): Inventory => ({
  items: { ...inventory.items, [itemId]: (inventory.items[itemId] ?? 0) + quantity },
});
export const removeItem = (inventory: Inventory, itemId: string, quantity = 1): Inventory | null => {
  const current = inventory.items[itemId] ?? 0;
  if (current < quantity) return null;
  return { items: { ...inventory.items, [itemId]: current - quantity } };
};
