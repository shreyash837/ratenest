import { Router } from "express";
import { addStore, addUser } from "../controllers/adminCreateController.js";
import { listStores, listUsers } from "../controllers/adminListController.js";
import { getDashboard } from "../controllers/adminPanelController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.use(requireAdmin); // token + admin role check for all routes below

router.get("/dashboard", getDashboard);
router.get("/stores", listStores);
router.get("/users", listUsers);
router.post("/users", addUser);
router.post("/stores", addStore);

export default router;