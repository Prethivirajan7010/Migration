import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    actorId: { type: String, required: true },
    actorName: { type: String, required: true },
    actorRole: { type: String, required: true, enum: ["admin", "manager", "operator"] },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true },
    metadata: { type: Object }
  },
  {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "audit_logs"
  }
);

export const AuditLogModel = mongoose.model("AuditLog", auditLogSchema);
