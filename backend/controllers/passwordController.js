import { changePassword } from "../services/passwordService.js";
import { getPasswordError } from "../utils/validators.js";

export async function updatePassword(req, res) {
  const { currentPassword, newPassword } = req.body || {};

  if (typeof currentPassword !== "string" || currentPassword === "") {
    return res.status(400).json({ message: "Current password is required" });
  }

  const validationError = getPasswordError(newPassword);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const result = await changePassword(req.auth.userId, currentPassword, newPassword);
  if (!result.success) {
    return res.status(400).json({ message: result.error });
  }

  return res.json({ message: "Password updated successfully" });
}