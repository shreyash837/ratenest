import { Router } from "express";
import { getCurrentUser, login, logout } from "../controllers/authController.js";
import { requireAuth,requireRole } from "../middleware/auth.js";
import { signup } from "../controllers/authController.js";
import { updatePassword } from "../controllers/passwordController.js";
import { getProfile } from "../controllers/authController.js";


const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireAuth, getCurrentUser);
router.post("/signup", signup);
router.put("/password", requireAuth, requireRole("USER", "STORE_OWNER"), updatePassword);
router.get("/profile", requireAuth, getProfile);
export default router;