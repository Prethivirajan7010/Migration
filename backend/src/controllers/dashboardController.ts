import { Request, Response } from "express";
import { fetchDashboardSummary } from "../services/dashboardService";

export async function getDashboardSummaryController(_req: Request, res: Response) {
  const summary = await fetchDashboardSummary();
  res.json(summary);
}
