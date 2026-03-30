"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const auditLogSchema = new mongoose_1.default.Schema({
    actorId: { type: String, required: true },
    actorName: { type: String, required: true },
    actorRole: { type: String, required: true, enum: ["admin", "manager", "operator"] },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true },
    metadata: { type: Object }
}, {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "audit_logs"
});
exports.AuditLogModel = mongoose_1.default.model("AuditLog", auditLogSchema);
