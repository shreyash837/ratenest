import bcrypt from "bcrypt";
import  pool  from "../config/db.js";

export async function changePassword(userId, currentPassword, newPassword) {
  const result = await pool.query(
    "SELECT password_hash FROM users WHERE user_id = $1",
    [userId]
  );
  const user = result.rows[0];

  if (!user) {
    return { success: false, error: "User not found" };
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password_hash);

  if (!isMatch) {
    return { success: false, error: "Current password is incorrect" };
  }

  const newHash = await bcrypt.hash(newPassword, 10);

  await pool.query("UPDATE users SET password_hash = $1 WHERE user_id = $2", [newHash, userId]);

  return { success: true };
}