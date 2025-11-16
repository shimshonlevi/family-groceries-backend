import { Schema, model, type Document, Types } from "mongoose";
export type ItemStatus = "pending" | "purchased" | "skipped";
export interface IShoppingListItem extends Document {
  listId: Types.ObjectId; name: string; quantity: number; unit?: string; notes?: string;
  status: ItemStatus; estimatedPrice?: number;
}
const schema = new Schema<IShoppingListItem>({
  listId: { type: Schema.Types.ObjectId, ref: "ShoppingList", required: true },
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  unit: { type: String },
  notes: { type: String },
  status: { type: String, enum: ["pending", "purchased", "skipped"], default: "pending" },
  estimatedPrice: { type: Number },
}, { timestamps: true });
export const ShoppingListItem = model<IShoppingListItem>("ShoppingListItem", schema);
