import type { Request, Response } from "express";
import { householdService } from "../services/household.service";

export async function createHousehold(req: Request, res: Response) {
  const { name } = req.body as { name: string };
  const h = await householdService.create(name);
  res.status(201).json(h);
}
