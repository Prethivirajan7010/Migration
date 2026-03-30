"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listSalaryBands = listSalaryBands;
const salaryRepository_1 = require("../repositories/salaryRepository");
async function listSalaryBands(role) {
    return (0, salaryRepository_1.getSalaryBands)(role);
}
