import { getStores, getUsers } from "../services/adminListService.js";

export async function listStores(req, res) {
  const result = await getStores(req.query);
  return res.json(result.rows);
}

export async function listUsers(req, res) {
  const result = await getUsers(req.query);
  return res.json(result.rows);
}