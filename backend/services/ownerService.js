import pool  from "../config/db.js";

export async function getShopDashboard(ownerId) {
  const shopResult = await pool.query(
    `SELECT s.store_id AS id,
            s.name AS "shopName", s.email AS "shopEmail", s.address AS "shopAddress",
            o.name AS "ownerName", o.email AS "ownerEmail", o.address AS "ownerAddress",
            COUNT(r.rating_id)::int AS "totalRatings",
            ROUND(AVG(r.rating), 1)::float AS "averageRating"
     FROM stores s
     JOIN users o ON o.user_id = s.owner_id
     LEFT JOIN ratings r ON r.store_id = s.store_id
     WHERE s.owner_id = $1
     GROUP BY s.store_id, o.user_id`,
    [ownerId]
  );
  const shop = shopResult.rows[0];

  if (!shop) {
    return { success: false, error: "No store is linked to this account" };
  }

  const raterResult = await pool.query(
    `SELECT r.rating_id AS id, u.name, r.rating
     FROM ratings r
     JOIN users u ON u.user_id = r.user_id
     WHERE r.store_id = $1
     ORDER BY u.name`,
    [shop.id]
  );

  return { success: true, shop, raters: raterResult.rows };
}