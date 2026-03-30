"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSalaryBandsController = getSalaryBandsController;
const salaryService_1 = require("../services/salaryService");
async function getSalaryBandsController(req, res) {
    const role = typeof req.query.role === "string" ? req.query.role : undefined;
    const salaryBands = await (0, salaryService_1.listSalaryBands)(role);
    res.json(salaryBands);
}
