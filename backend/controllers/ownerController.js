import { getShopDashboard } from "../services/ownerService.js";

export async function showDashboard(req, res) {
  const result = await getShopDashboard(req.auth.userId);

  if (!result.success) {
    return res.status(404).json({ message: result.error });
  }

  return res.json({ shop: result.shop, raters: result.raters });
}