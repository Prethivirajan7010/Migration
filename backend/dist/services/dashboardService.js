"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchDashboardSummary = fetchDashboardSummary;
const dashboardRepository_1 = require("../repositories/dashboardRepository");
async function fetchDashboardSummary() {
    return (0, dashboardRepository_1.getDashboardSummary)();
}
