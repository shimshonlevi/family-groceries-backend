import { Schema, model, type Document } from "mongoose";
export interface IHousehold extends Document { name: string; }
const schema = new Schema<IHousehold>({ name: { type: String, required: true } }, { timestamps: true });
export const Household = model<IHousehold>("Household", schema);
