"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const mockData_1 = require("../data/mockData");
const router = (0, express_1.Router)();
router.get("/stats", (_req, res) => {
    res.json(mockData_1.dashboardStats);
});
router.get("/jobs", (_req, res) => {
    res.json(mockData_1.jobListings);
});
exports.default = router;
