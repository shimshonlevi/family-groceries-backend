import { Router } from "express";
import { validate } from "../middlewares/validate";
import { createHouseholdSchema } from "../validations/household.schema";
import { createHousehold } from "../controllers/household.controller";

const r = Router();
r.post("/", validate(createHouseholdSchema), createHousehold);
export default r;
