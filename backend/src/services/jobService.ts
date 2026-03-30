import { createJob, deleteJob, getJobs, type JobFilters, updateJob } from "../repositories/jobRepository";
import type { JobInput } from "../types/domain";

export async function listJobs(filters: JobFilters) {
  return getJobs(filters);
}

export async function addJob(payload: JobInput) {
  return createJob(payload);
}

export async function editJob(id: number, payload: JobInput) {
  return updateJob(id, payload);
}

export async function removeJob(id: number) {
  return deleteJob(id);
}
