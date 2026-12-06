import { createStoreWithOwner, createUser } from "../services/adminCreateService.js";
import { getPasswordError, getProfileError } from "../utils/validators.js";

export async function addUser(req, res) {
  const body = req.body || {};

  if (body.role !== "USER" && body.role !== "ADMIN") {
    return res.status(400).json({ message: "Invalid role" });
  }

  const validationError = getProfileError(body) || getPasswordError(body.password);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const result = await createUser(body, body.role);
  if (!result.success) {
    return res.status(409).json({ message: result.error });
  }

  return res.status(201).json({ message: "User added successfully" });
}

export async function addStore(req, res) {
  const { owner, store } = req.body || {};

  if (!owner || !store) {
    return res.status(400).json({ message: "Owner and store details are required" });
  }

  const ownerError = getProfileError(owner) || getPasswordError(owner.password);
  if (ownerError) {
    return res.status(400).json({ message: `Owner: ${ownerError}` });
  }

  const storeError = getProfileError(store);
  if (storeError) {
    return res.status(400).json({ message: `Store: ${storeError}` });
  }

  const result = await createStoreWithOwner(owner, store);
  if (!result.success) {
    return res.status(409).json({ message: result.error });
  }

  return res.status(201).json({ message: "Store added successfully" });
}