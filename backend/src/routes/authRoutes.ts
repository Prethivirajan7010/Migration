import { Router } from "express";
import { getAuditLogsController, login } from "../controllers/authController";
import { requireRoles } from "../middleware/roleGuard";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.post("/login", asyncHandler(login));
router.get("/audit-logs", requireRoles("admin"), asyncHandler(getAuditLogsController));
export default router;
