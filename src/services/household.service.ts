import { householdRepo } from "../repositories/household.repo";

export const householdService = {
  create(name: string) {
    return householdRepo.create(name);
  },
  async requireById(householdId: string) {
    const h = await householdRepo.getById(householdId);
    if (!h) throw { statusCode: 404, expose: true, message: "Household not found" };
    return h;
  },
};
