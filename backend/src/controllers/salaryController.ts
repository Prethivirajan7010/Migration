import { Request, Response } from "express";
import { listSalaryBands } from "../services/salaryService";

export async function getSalaryBandsController(req: Request, res: Response) {
  const role = typeof req.query.role === "string" ? req.query.role : undefined;
  const salaryBands = await listSalaryBands(role);
  res.json(salaryBands);
}
