"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJobsController = getJobsController;
exports.createJobController = createJobController;
exports.updateJobController = updateJobController;
exports.deleteJobController = deleteJobController;
const jobService_1 = require("../services/jobService");
const auditService_1 = require("../services/auditService");
function getActor(req) {
    return {
        actorId: String(req.headers["x-user-id"] || "unknown-user"),
        actorName: String(req.headers["x-user-name"] || "Unknown User"),
        actorRole: String(req.headers["x-user-role"] || "manager")
    };
}
async function getJobsController(req, res) {
    const jobs = await (0, jobService_1.listJobs)({
        search: typeof req.query.search === "string" ? req.query.search : undefined,
        location: typeof req.query.location === "string" ? req.query.location : undefined,
        type: typeof req.query.type === "string" ? req.query.type : undefined
    });
    res.json(jobs);
}
function getJobPayload(body) {
    return {
        title: body.title,
        location: body.location,
        salary: body.salary,
        type: body.type,
        managerName: body.managerName
    };
}
async function createJobController(req, res) {
    const payload = getJobPayload(req.body);
    if (!payload.title || !payload.location || !payload.salary || !payload.type || !payload.managerName) {
        res.status(400).json({ message: "All job fields are required." });
        return;
    }
    const created = await (0, jobService_1.addJob)(payload);
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "create", entityType: "job", entityId: String(created.id), metadata: { title: created.title } });
    res.status(201).json(created);
}
async function updateJobController(req, res) {
    const payload = getJobPayload(req.body);
    const id = Number(req.params.id);
    const updated = await (0, jobService_1.editJob)(id, payload);
    if (!updated) {
        res.status(404).json({ message: "Job not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "update", entityType: "job", entityId: String(updated.id), metadata: { title: updated.title } });
    res.json(updated);
}
async function deleteJobController(req, res) {
    const id = Number(req.params.id);
    const removed = await (0, jobService_1.removeJob)(id);
    if (!removed) {
        res.status(404).json({ message: "Job not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "delete", entityType: "job", entityId: String(id) });
    res.status(204).send();
}
