import { getStoreDetails, getStoreList, saveRating } from "../services/storeService.js";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function listStores(req, res) {
  const search = String(req.query.search || "").trim();
  const result = await getStoreList(req.auth.userId, search, req.query.sort);

  return res.json(result.stores);
}

export async function showStore(req, res) {
  const { storeId } = req.params;

  if (!UUID_PATTERN.test(storeId)) {
    return res.status(404).json({ message: "Store not found" });
  }

  const result = await getStoreDetails(storeId, req.auth.userId);

  if (!result.success) {
    return res.status(404).json({ message: result.error });
  }

  return res.json({ store: result.store, recentRatings: result.recentRatings });
}

export async function rateStore(req, res) {
  const { storeId } = req.params;
  const { rating } = req.body || {};

  if (!UUID_PATTERN.test(storeId)) {
    return res.status(404).json({ message: "Store not found" });
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  const result = await saveRating(req.auth.userId, storeId, rating);

  if (!result.success) {
    return res.status(404).json({ message: result.error });
  }

  return res.json({ message: "Your rating has been saved" });
}