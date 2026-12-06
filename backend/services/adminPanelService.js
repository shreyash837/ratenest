import pool from "../config/db.js";

export async function getAdminPanelData(userId) {
  const result = await pool.query(
    `SELECT
       name AS "adminName",
       (SELECT COUNT(*)::int FROM stores) AS "totalStores",
       (SELECT COUNT(*)::int FROM users) AS "totalUsers",
       (SELECT COUNT(*)::int FROM ratings) AS "totalRatings"
     FROM users
     WHERE user_id = $1 AND role = 'ADMIN'`,
    [userId]
  );

  const dashboard = result.rows[0];

  if (!dashboard) {
    return { success: false, error: "Admin not found" };
  }

  return { success: true, dashboard };
}