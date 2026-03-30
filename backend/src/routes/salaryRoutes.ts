import { Router } from "express";
import { getSalaryBandsController } from "../controllers/salaryController";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.get("/", asyncHandler(getSalaryBandsController));
export default router;
