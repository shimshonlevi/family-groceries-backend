import type { Request, Response } from "express";
import { listService } from "../services/list.service";

export async function getCurrentList(req: Request, res: Response) {
  const { householdId } = req;
  const data = await listService.getActiveWithItems(householdId!);
  res.json(data);
}

export async function addItem(req: Request, res: Response) {
  const { householdId } = req.params;
  const { name, quantity, unit, notes } = req.body;
  const item = await listService.addItem(householdId, { name, quantity, unit, notes });
  res.status(201).json(item);
}

export async function patchItem(req: Request, res: Response) {
  const { itemId } = req.params;
  const { status } = req.body as { status: "pending"|"purchased"|"skipped" };
  const item = await listService.updateItemStatus(itemId, status);
  res.json(item);
}

export async function doCheckout(req: Request, res: Response) {
  const { householdId } = req.params;
  const result = await listService.checkout(householdId);
  res.json(result);
}
