import { Schema, model, type Document, Types } from "mongoose";
export type ListStatus = "active" | "archived";
export interface IShoppingList extends Document { householdId: Types.ObjectId; status: ListStatus; }
const schema = new Schema<IShoppingList>({
  householdId: { type: Schema.Types.ObjectId, ref: "Household", required: true },
  status: { type: String, enum: ["active", "archived"], default: "active" },
}, { timestamps: true });
export const ShoppingList = model<IShoppingList>("ShoppingList", schema);
