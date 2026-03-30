import { Router } from "express";
import { getLocationsController } from "../controllers/locationController";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
router.get("/", asyncHandler(getLocationsController));
export default router;
