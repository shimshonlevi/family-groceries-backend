import { z } from "zod";

export const addItemSchema = {
  params: z.object({ householdId: z.string().length(24, "Invalid householdId") }),
  body: z.object({
    name: z.string().min(1),
    quantity: z.number().int().positive().optional(),
    unit: z.string().optional(),
    notes: z.string().optional(),
  }),
};

export const patchItemSchema = {
  params: z.object({ itemId: z.string().length(24, "Invalid itemId") }),
  body: z.object({
    status: z.enum(["pending", "purchased", "skipped"]),
  }),
};

export const checkoutSchema = {
  params: z.object({ householdId: z.string().length(24, "Invalid householdId") }),
};
