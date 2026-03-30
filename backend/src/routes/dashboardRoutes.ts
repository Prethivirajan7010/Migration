import { Router } from "express";
import { getDashboardSummaryController } from "../controllers/dashboardController";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.get("/summary", asyncHandler(getDashboardSummaryController));
export default router;
