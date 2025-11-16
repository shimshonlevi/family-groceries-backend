import { ShoppingList } from "../models/ShoppingList";
export const listRepo = {
  findActive(householdId: string)      { return ShoppingList.findOne({ householdId, status: "active" }); },
  createActive(householdId: string)    { return ShoppingList.create({ householdId, status: "active" }); },
  archive(listId: string)              { return ShoppingList.findByIdAndUpdate(listId, { status: "archived" }, { new: true }); },
};
