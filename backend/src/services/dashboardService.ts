import { getDashboardSummary } from "../repositories/dashboardRepository";

export async function fetchDashboardSummary() {
  return getDashboardSummary();
}
