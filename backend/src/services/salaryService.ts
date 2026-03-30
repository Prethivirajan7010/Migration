import { getSalaryBands } from "../repositories/salaryRepository";

export async function listSalaryBands(role?: string) {
  return getSalaryBands(role);
}
