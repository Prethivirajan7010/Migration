import { Request, Response } from "express";
import { addJob, editJob, listJobs, removeJob } from "../services/jobService";
import { recordAuditLog } from "../services/auditService";
import type { UserRole } from "../types/domain";

function getActor(req: Request) {
  return {
    actorId: String(req.headers["x-user-id"] || "unknown-user"),
    actorName: String(req.headers["x-user-name"] || "Unknown User"),
    actorRole: String(req.headers["x-user-role"] || "manager") as UserRole
  };
}

export async function getJobsController(req: Request, res: Response) {
  const jobs = await listJobs({
    search: typeof req.query.search === "string" ? req.query.search : undefined,
    location: typeof req.query.location === "string" ? req.query.location : undefined,
    type: typeof req.query.type === "string" ? req.query.type : undefined
  });

  res.json(jobs);
}

function getJobPayload(body: Request["body"]) {
  return {
    title: body.title,
    location: body.location,
    salary: body.salary,
    type: body.type,
    managerName: body.managerName
  };
}

export async function createJobController(req: Request, res: Response) {
  const payload = getJobPayload(req.body);
  if (!payload.title || !payload.location || !payload.salary || !payload.type || !payload.managerName) {
    res.status(400).json({ message: "All job fields are required." });
    return;
  }

  const created = await addJob(payload);
  await recordAuditLog({ ...getActor(req), action: "create", entityType: "job", entityId: String(created.id), metadata: { title: created.title } });
  res.status(201).json(created);
}

export async function updateJobController(req: Request, res: Response) {
  const payload = getJobPayload(req.body);
  const id = Number(req.params.id);
  const updated = await editJob(id, payload);
  if (!updated) {
    res.status(404).json({ message: "Job not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "update", entityType: "job", entityId: String(updated.id), metadata: { title: updated.title } });
  res.json(updated);
}

export async function deleteJobController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const removed = await removeJob(id);
  if (!removed) {
    res.status(404).json({ message: "Job not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "delete", entityType: "job", entityId: String(id) });
  res.status(204).send();
}
