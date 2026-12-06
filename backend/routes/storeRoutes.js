import { Router } from "express";
import { listStores, rateStore, showStore } from "../controllers/storeController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("USER"));

router.get("/", listStores);
router.get("/:storeId", showStore);
router.put("/:storeId/rating", rateStore);

export default router;