import { Router } from "express";
import { validate } from "../middlewares/validate";
import { addItemSchema, checkoutSchema, patchItemSchema } from "../validations/list.schema";
import { addItem, doCheckout, getCurrentList, patchItem } from "../controllers/list.controller";

const r = Router();

// קבלת הרשימה הנוכחית דרך Header: x-household-id
r.get("/current", (req, _res, next) => {
  const id = req.header("x-household-id");
  if (!id) return next({ statusCode: 400, expose: true, message: "x-household-id header required" });
  (req as any).householdId = id;
  next();
}, getCurrentList);

// הוספת פריט/Checkout דרך :householdId בפרמטרים
r.post("/:householdId/items", validate(addItemSchema), addItem);
r.post("/:householdId/checkout", validate(checkoutSchema), doCheckout);

// עדכון סטטוס פריט
r.patch("/items/:itemId", validate(patchItemSchema), patchItem);

export default r;
