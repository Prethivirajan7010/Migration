import { getJobs } from "./jobRepository";
import { getManagerRegistrations, getPeopleRegistrations } from "./registrationRepository";
import type { DashboardSummary } from "../types/domain";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const [people, managers, jobs] = await Promise.all([
    getPeopleRegistrations(),
    getManagerRegistrations(),
    getJobs({})
  ]);

  return {
    peopleRegistration: people.length,
    managerRegistration: managers.length,
    activePeople: people.filter((item) => item.status.toLowerCase() === "active").length,
    activeManager: managers.filter((item) => item.status.toLowerCase() === "active").length,
    totalWorks: jobs.filter((item) => item.isActive).length
  };
}
