import { Household } from "../models/Household";
export const householdRepo = {
  create(name: string) { return Household.create({ name }); },
  getById(id: string)  { return Household.findById(id); },
};
