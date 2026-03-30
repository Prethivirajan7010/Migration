"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuditLog = createAuditLog;
exports.getAuditLogs = getAuditLogs;
const AuditLogModel_1 = require("../models/AuditLogModel");
const mockStore_1 = require("../data/mockStore");
const queryRunner_1 = require("./queryRunner");
function mapAudit(document) {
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
async function createAuditLog(payload) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const created = await AuditLogModel_1.AuditLogModel.create(payload);
        return mapAudit(created.toObject());
    }, () => {
        const record = { id: `audit-${Date.now()}`, createdAt: new Date().toISOString(), ...payload };
        mockStore_1.mockAuditLogs.unshift(record);
        return record;
    });
}
async function getAuditLogs() {
    return (0, queryRunner_1.executeQuery)(async () => {
        const records = await AuditLogModel_1.AuditLogModel.find({}).sort({ createdAt: -1 }).limit(50).lean();
        return records.map(mapAudit);
    }, () => mockStore_1.mockAuditLogs);
}
