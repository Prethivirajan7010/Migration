"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordAuditLog = recordAuditLog;
exports.listAuditLogs = listAuditLogs;
const auditRepository_1 = require("../repositories/auditRepository");
async function recordAuditLog(payload) {
    return (0, auditRepository_1.createAuditLog)(payload);
}
async function listAuditLogs() {
    return (0, auditRepository_1.getAuditLogs)();
}
