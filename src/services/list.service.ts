import { Types } from "mongoose";
import { itemRepo } from "../repositories/item.repo";
import { listRepo } from "../repositories/list.repo";

export const listService = {
  async getOrCreateActive(householdId: string) {
    const existing = await listRepo.findActive(householdId);
    if (existing) return existing;
    return listRepo.createActive(householdId);
  },

  async getActiveWithItems(householdId: string) {
    const list = await this.getOrCreateActive(householdId);
    const items = await itemRepo.findByList(list.id);
    return { list, items };
  },

  async addItem(householdId: string, data: { name: string; quantity?: number; unit?: string; notes?: string; }) {
    const list = await this.getOrCreateActive(householdId);
    return itemRepo.create({
      listId: new Types.ObjectId(list.id),
      name: data.name,
      quantity: data.quantity ?? 1,
      unit: data.unit,
      notes: data.notes,
    });
  },

  async updateItemStatus(itemId: string, status: "pending"|"purchased"|"skipped") {
    const updated = await itemRepo.updateStatus(itemId, status);
    if (!updated) throw { statusCode: 404, expose: true, message: "Item not found" };
    return updated;
  },

  async checkout(householdId: string) {
    const list = await this.getOrCreateActive(householdId);
    const all = await itemRepo.findByList(list.id);
    const remaining = all.filter(i => i.status !== "purchased");

    const archived = await listRepo.archive(list.id);
    const newList = await listRepo.createActive(householdId);

    if (remaining.length) {
      await itemRepo.bulkInsert(
        remaining.map(i => ({
          listId: newList.id,
          name: i.name,
          quantity: i.quantity,
          unit: i.unit,
          notes: i.notes,
          status: "pending",
          estimatedPrice: i.estimatedPrice,
        })),
      );
    }
    return { archivedListId: archived?.id, newListId: newList.id };
  },
};
