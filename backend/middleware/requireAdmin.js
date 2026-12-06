import { requireAuth, requireRole } from "./auth.js";

// A request must be signed in and belong to an admin
export const requireAdmin = [requireAuth, requireRole("ADMIN")];