import { jobs } from "../data/mockStore";
import { JobModel } from "../models/JobModel";
import type { JobInput, JobRecord } from "../types/domain";
import { executeQuery } from "./queryRunner";

export type JobFilters = {
  search?: string;
  location?: string;
  type?: string;
};

function mapJob(document: any): JobRecord {
  return {
    id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
    title: document.title,
    location: document.location,
    salary: document.salary,
    type: document.type,
    managerName: document.managerName,
    isActive: Boolean(document.isActive),
    createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
  };
}

export async function getJobs(filters: JobFilters): Promise<JobRecord[]> {
  return executeQuery(async () => {
    const query: Record<string, unknown> = {};
    if (filters.search) query.title = { $regex: filters.search, $options: "i" };
    if (filters.location) query.location = { $regex: filters.location, $options: "i" };
    if (filters.type) query.type = { $regex: filters.type, $options: "i" };
    const result = await JobModel.find(query).sort({ createdAt: -1 }).lean();
    return result.map(mapJob);
  }, () => jobs.filter((job) => {
    const matchesSearch = !filters.search || job.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters.type || job.type.toLowerCase().includes(filters.type.toLowerCase());
    return matchesSearch && matchesLocation && matchesType;
  }));
}

export async function createJob(input: JobInput): Promise<JobRecord> {
  return executeQuery(async () => {
    const created = await JobModel.create({ ...input, isActive: true });
    return mapJob(created.toObject());
  }, () => {
    const record: JobRecord = { id: jobs.length + 1, createdAt: new Date().toISOString(), isActive: true, ...input };
    jobs.unshift(record);
    return record;
  });
}

export async function updateJob(id: number, input: JobInput): Promise<JobRecord | null> {
  return executeQuery(async () => {
    const docs = await JobModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return null;
    doc.set(input);
    await doc.save();
    return mapJob(doc.toObject());
  }, () => {
    const index = jobs.findIndex((item) => item.id === id);
    if (index === -1) return null;
    jobs[index] = { ...jobs[index], ...input };
    return jobs[index];
  });
}

export async function deleteJob(id: number): Promise<boolean> {
  return executeQuery(async () => {
    const docs = await JobModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return false;
    await JobModel.deleteOne({ _id: doc._id });
    return true;
  }, () => {
    const index = jobs.findIndex((item) => item.id === id);
    if (index === -1) return false;
    jobs.splice(index, 1);
    return true;
  });
}
