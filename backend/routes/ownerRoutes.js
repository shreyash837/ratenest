import { Router } from "express";
import { showDashboard } from "../controllers/ownerController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/dashboard", requireAuth, requireRole("STORE_OWNER"), showDashboard);

export default router;