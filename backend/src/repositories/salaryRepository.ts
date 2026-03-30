import { salaries } from "../data/mockStore";
import { SalaryBandModel } from "../models/SalaryBandModel";
import type { SalaryBand } from "../types/domain";
import { executeQuery } from "./queryRunner";

function mapSalary(document: any): SalaryBand {
  return {
    id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
    roleName: document.roleName,
    dailyBand: document.dailyBand,
    weeklyBand: document.weeklyBand,
    monthlyBand: document.monthlyBand
  };
}

export async function getSalaryBands(role?: string): Promise<SalaryBand[]> {
  return executeQuery(async () => {
    const query = role ? { roleName: { $regex: role, $options: "i" } } : {};
    const result = await SalaryBandModel.find(query).sort({ roleName: 1 }).lean();
    return result.map(mapSalary);
  }, () => salaries.filter((item) => !role || item.roleName.toLowerCase().includes(role.toLowerCase())));
}

