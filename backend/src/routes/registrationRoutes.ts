import { Router } from "express";
import {
  createManagerController,
  createPeopleController,
  deleteManagerController,
  deletePeopleController,
  getManagersController,
  getPeopleController,
  updateManagerController,
  updatePeopleController
} from "../controllers/registrationController";
import { requireRoles } from "../middleware/roleGuard";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.get("/people", asyncHandler(getPeopleController));
router.post("/people", requireRoles("admin", "operator"), asyncHandler(createPeopleController));
router.put("/people/:id", requireRoles("admin", "operator"), asyncHandler(updatePeopleController));
router.delete("/people/:id", requireRoles("admin"), asyncHandler(deletePeopleController));
router.get("/managers", asyncHandler(getManagersController));
router.post("/managers", requireRoles("admin", "operator"), asyncHandler(createManagerController));
router.put("/managers/:id", requireRoles("admin", "operator"), asyncHandler(updateManagerController));
router.delete("/managers/:id", requireRoles("admin"), asyncHandler(deleteManagerController));
export default router;
