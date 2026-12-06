import { getAdminPanelData } from "../services/adminPanelService.js";

export async function getDashboard(req, res) {
  const result = await getAdminPanelData(req.auth.userId);

  if (!result.success) {
    return res.status(404).json({ message: result.error });
  }

  return res.json(result.dashboard);
}