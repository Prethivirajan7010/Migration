"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSalaryBands = getSalaryBands;
const mockStore_1 = require("../data/mockStore");
const SalaryBandModel_1 = require("../models/SalaryBandModel");
const queryRunner_1 = require("./queryRunner");
function mapSalary(document) {
    return {
        id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
        roleName: document.roleName,
        dailyBand: document.dailyBand,
        weeklyBand: document.weeklyBand,
        monthlyBand: document.monthlyBand
    };
}
async function getSalaryBands(role) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const query = role ? { roleName: { $regex: role, $options: "i" } } : {};
        const result = await SalaryBandModel_1.SalaryBandModel.find(query).sort({ roleName: 1 }).lean();
        return result.map(mapSalary);
    }, () => mockStore_1.salaries.filter((item) => !role || item.roleName.toLowerCase().includes(role.toLowerCase())));
}
