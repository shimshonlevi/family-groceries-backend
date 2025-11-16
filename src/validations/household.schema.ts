import { z } from "zod";

export const createHouseholdSchema = {
  body: z.object({
    name: z.string().min(2).max(60),
  }),
};
