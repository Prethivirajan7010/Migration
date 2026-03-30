import { AuditLogModel } from "../models/AuditLogModel";
import { mockAuditLogs } from "../data/mockStore";
import type { AuditLog, UserRole } from "../types/domain";
import { executeQuery } from "./queryRunner";

export type AuditPayload = {
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
};

function mapAudit(document: any): AuditLog {
  return {
    id: String(document._id || document.id),
    actorId: document.actorId,
    actorName: document.actorName,
    actorRole: document.actorRole,
    action: document.action,
    entityType: document.entityType,
    entityId: document.entityId,
    metadata: document.metadata,
    createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
  };
}

export async function createAuditLog(payload: AuditPayload): Promise<AuditLog> {
  return executeQuery(async () => {
    const created = await AuditLogModel.create(payload);
    return mapAudit(created.toObject());
  }, () => {
    const record: AuditLog = { id: `audit-${Date.now()}`, createdAt: new Date().toISOString(), ...payload };
    mockAuditLogs.unshift(record);
    return record;
  });
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  return executeQuery(async () => {
    const records = await AuditLogModel.find({}).sort({ createdAt: -1 }).limit(50).lean();
    return records.map(mapAudit);
  }, () => mockAuditLogs);
}
