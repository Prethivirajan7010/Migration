"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPeopleController = getPeopleController;
exports.createPeopleController = createPeopleController;
exports.updatePeopleController = updatePeopleController;
exports.deletePeopleController = deletePeopleController;
exports.getManagersController = getManagersController;
exports.createManagerController = createManagerController;
exports.updateManagerController = updateManagerController;
exports.deleteManagerController = deleteManagerController;
const registrationService_1 = require("../services/registrationService");
const auditService_1 = require("../services/auditService");
function getActor(req) {
    return {
        actorId: String(req.headers["x-user-id"] || "unknown-user"),
        actorName: String(req.headers["x-user-name"] || "Unknown User"),
        actorRole: String(req.headers["x-user-role"] || "operator")
    };
}
function getPersonPayload(body) {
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
function getManagerPayload(body) {
    return {
        companyName: body.companyName,
        contactPerson: body.contactPerson,
        mobileNumber: body.mobileNumber,
        hiringLocation: body.hiringLocation,
        openRoles: Number(body.openRoles || 0),
        status: body.status || "Active"
    };
}
async function getPeopleController(_req, res) {
    const records = await (0, registrationService_1.listPeopleRegistrations)();
    res.json(records);
}
async function createPeopleController(req, res) {
    const payload = getPersonPayload(req.body);
    if (!payload.fullName || !payload.mobileNumber || !payload.nativeLanguage || !payload.preferredJob || !payload.preferredLocation) {
        res.status(400).json({ message: "All people registration fields are required." });
        return;
    }
    const created = await (0, registrationService_1.registerPerson)(payload);
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "create", entityType: "person", entityId: String(created.id), metadata: { fullName: created.fullName } });
    res.status(201).json(created);
}
async function updatePeopleController(req, res) {
    const id = Number(req.params.id);
    const updated = await (0, registrationService_1.editPerson)(id, getPersonPayload(req.body));
    if (!updated) {
        res.status(404).json({ message: "Worker registration not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "update", entityType: "person", entityId: String(updated.id), metadata: { fullName: updated.fullName } });
    res.json(updated);
}
async function deletePeopleController(req, res) {
    const id = Number(req.params.id);
    const removed = await (0, registrationService_1.removePerson)(id);
    if (!removed) {
        res.status(404).json({ message: "Worker registration not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "delete", entityType: "person", entityId: String(id) });
    res.status(204).send();
}
async function getManagersController(_req, res) {
    const records = await (0, registrationService_1.listManagerRegistrations)();
    res.json(records);
}
async function createManagerController(req, res) {
    const payload = getManagerPayload(req.body);
    if (!payload.companyName || !payload.contactPerson || !payload.mobileNumber || !payload.hiringLocation) {
        res.status(400).json({ message: "All manager registration fields are required." });
        return;
    }
    const created = await (0, registrationService_1.registerManager)(payload);
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "create", entityType: "manager", entityId: String(created.id), metadata: { companyName: created.companyName } });
    res.status(201).json(created);
}
async function updateManagerController(req, res) {
    const id = Number(req.params.id);
    const updated = await (0, registrationService_1.editManager)(id, getManagerPayload(req.body));
    if (!updated) {
        res.status(404).json({ message: "Manager registration not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "update", entityType: "manager", entityId: String(updated.id), metadata: { companyName: updated.companyName } });
    res.json(updated);
}
async function deleteManagerController(req, res) {
    const id = Number(req.params.id);
    const removed = await (0, registrationService_1.removeManager)(id);
    if (!removed) {
        res.status(404).json({ message: "Manager registration not found." });
        return;
    }
    await (0, auditService_1.recordAuditLog)({ ...getActor(req), action: "delete", entityType: "manager", entityId: String(id) });
    res.status(204).send();
}
