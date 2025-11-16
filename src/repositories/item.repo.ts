import { ShoppingListItem } from "../models/ShoppingListItem";
export const itemRepo = {
  findByList(listId: string)                  { return ShoppingListItem.find({ listId }).sort({ createdAt: 1 }); },
  create(doc: Parameters<typeof ShoppingListItem.create>[0]) { return ShoppingListItem.create(doc); },
  updateStatus(id: string, status: "pending"|"purchased"|"skipped") {
    return ShoppingListItem.findByIdAndUpdate(id, { status }, { new: true });
  },
  bulkInsert(docs: any[])                     { return ShoppingListItem.insertMany(docs); },
};
