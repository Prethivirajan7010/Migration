"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardSummaryController = getDashboardSummaryController;
const dashboardService_1 = require("../services/dashboardService");
async function getDashboardSummaryController(_req, res) {
    const summary = await (0, dashboardService_1.fetchDashboardSummary)();
    res.json(summary);
}
