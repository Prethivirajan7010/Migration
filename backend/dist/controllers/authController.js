"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.getAuditLogsController = getAuditLogsController;
const authService_1 = require("../services/authService");
const auditService_1 = require("../services/auditService");
async function login(req, res) {
    const { username, language, loginType, role, password } = req.body;
    if (!language || !role || (!username && loginType !== "google") || !password) {
        res.status(400).json({ message: "Username, password, language, and role are required." });
        return;
    }
    try {
        const user = await (0, authService_1.loginUser)({
            username,
            mobileNumber: undefined,
            password,
            language,
            loginType: loginType || "manual",
            role: role
        });
        res.json({ message: "Login successful", user });
    }
    catch (error) {
        res.status(401).json({ message: error instanceof Error ? error.message : "Login failed." });
    }
}
async function getAuditLogsController(_req, res) {
    const records = await (0, auditService_1.listAuditLogs)();
    res.json(records);
}
