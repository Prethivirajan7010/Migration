import { createAuditLog, getAuditLogs } from "../repositories/auditRepository";
import type { UserRole } from "../types/domain";

export async function recordAuditLog(payload: {
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}) {
  return createAuditLog(payload);
}

export async function listAuditLogs() {
  return getAuditLogs();
}
