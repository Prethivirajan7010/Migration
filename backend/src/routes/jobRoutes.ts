import { Router } from "express";
import { createJobController, deleteJobController, getJobsController, updateJobController } from "../controllers/jobController";
import { requireRoles } from "../middleware/roleGuard";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.get("/", asyncHandler(getJobsController));
router.post("/", requireRoles("admin", "manager"), asyncHandler(createJobController));
router.put("/:id", requireRoles("admin", "manager"), asyncHandler(updateJobController));
router.delete("/:id", requireRoles("admin"), asyncHandler(deleteJobController));
export default router;
