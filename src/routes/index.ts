import { Router } from "express";
import householdRoutes from "./household.routes";
import listRoutes from "./list.routes";

const r = Router();
r.get("/health", (_req, res) => res.json({ ok: true }));
r.use("/households", householdRoutes);
r.use("/lists", listRoutes);

export default r;
