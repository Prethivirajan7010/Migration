import { Request, Response } from "express";
import {
  editManager,
  editPerson,
  listManagerRegistrations,
  listPeopleRegistrations,
  registerManager,
  registerPerson,
  removeManager,
  removePerson
} from "../services/registrationService";
import { recordAuditLog } from "../services/auditService";
import type { UserRole } from "../types/domain";

function getActor(req: Request) {
  return {
    actorId: String(req.headers["x-user-id"] || "unknown-user"),
    actorName: String(req.headers["x-user-name"] || "Unknown User"),
    actorRole: String(req.headers["x-user-role"] || "operator") as UserRole
  };
}

function getPersonPayload(body: Request["body"]) {
  return {
    fullName: body.fullName,
    mobileNumber: body.mobileNumber,
    nativeLanguage: body.nativeLanguage,
    preferredJob: body.preferredJob,
    preferredLocation: body.preferredLocation,
    experienceYears: Number(body.experienceYears || 0),
    status: body.status || "Active"
  };
}

function getManagerPayload(body: Request["body"]) {
  return {
    companyName: body.companyName,
    contactPerson: body.contactPerson,
    mobileNumber: body.mobileNumber,
    hiringLocation: body.hiringLocation,
    openRoles: Number(body.openRoles || 0),
    status: body.status || "Active"
  };
}

export async function getPeopleController(_req: Request, res: Response) {
  const records = await listPeopleRegistrations();
  res.json(records);
}

export async function createPeopleController(req: Request, res: Response) {
  const payload = getPersonPayload(req.body);
  if (!payload.fullName || !payload.mobileNumber || !payload.nativeLanguage || !payload.preferredJob || !payload.preferredLocation) {
    res.status(400).json({ message: "All people registration fields are required." });
    return;
  }

  const created = await registerPerson(payload);
  await recordAuditLog({ ...getActor(req), action: "create", entityType: "person", entityId: String(created.id), metadata: { fullName: created.fullName } });
  res.status(201).json(created);
}

export async function updatePeopleController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const updated = await editPerson(id, getPersonPayload(req.body));
  if (!updated) {
    res.status(404).json({ message: "Worker registration not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "update", entityType: "person", entityId: String(updated.id), metadata: { fullName: updated.fullName } });
  res.json(updated);
}

export async function deletePeopleController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const removed = await removePerson(id);
  if (!removed) {
    res.status(404).json({ message: "Worker registration not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "delete", entityType: "person", entityId: String(id) });
  res.status(204).send();
}

export async function getManagersController(_req: Request, res: Response) {
  const records = await listManagerRegistrations();
  res.json(records);
}

export async function createManagerController(req: Request, res: Response) {
  const payload = getManagerPayload(req.body);
  if (!payload.companyName || !payload.contactPerson || !payload.mobileNumber || !payload.hiringLocation) {
    res.status(400).json({ message: "All manager registration fields are required." });
    return;
  }

  const created = await registerManager(payload);
  await recordAuditLog({ ...getActor(req), action: "create", entityType: "manager", entityId: String(created.id), metadata: { companyName: created.companyName } });
  res.status(201).json(created);
}

export async function updateManagerController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const updated = await editManager(id, getManagerPayload(req.body));
  if (!updated) {
    res.status(404).json({ message: "Manager registration not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "update", entityType: "manager", entityId: String(updated.id), metadata: { companyName: updated.companyName } });
  res.json(updated);
}

export async function deleteManagerController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const removed = await removeManager(id);
  if (!removed) {
    res.status(404).json({ message: "Manager registration not found." });
    return;
  }
  await recordAuditLog({ ...getActor(req), action: "delete", entityType: "manager", entityId: String(id) });
  res.status(204).send();
}
