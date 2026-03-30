"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dashboardController_1 = require("../controllers/dashboardController");
const asyncHandler_1 = require("../utils/asyncHandler");
const router = (0, express_1.Router)();
router.get("/summary", (0, asyncHandler_1.asyncHandler)(dashboardController_1.getDashboardSummaryController));
exports.default = router;
