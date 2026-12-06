import pool from "../config/db.js";

const SORT_OPTIONS = {
  name_asc: "s.name ASC",
  name_desc: "s.name DESC",
  rating_desc: `"averageRating" DESC NULLS LAST, s.name ASC`,
};

const FOREIGN_KEY_ERROR = "23503";

export async function getStoreList(userId, search, sort) {
  let orderBy = SORT_OPTIONS.name_asc;
  if (Object.hasOwn(SORT_OPTIONS, sort)) {
    orderBy = SORT_OPTIONS[sort];
  }

  const result = await pool.query(
    `SELECT s.store_id AS id, s.name, s.address,
            ROUND(AVG(r.rating), 1)::float AS "averageRating",
            MAX(r.rating) FILTER (WHERE r.user_id = $1) AS "userRating"
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.store_id
     WHERE s.name ILIKE $2 OR s.address ILIKE $2
     GROUP BY s.store_id
     ORDER BY ${orderBy}`,
    [userId, `%${search}%`]
  );

  return { success: true, stores: result.rows };
}

export async function getStoreDetails(storeId, userId) {
  const storeResult = await pool.query(
    `SELECT s.store_id AS id, s.name, s.email, s.address,
            o.name AS "ownerName",
            ROUND(AVG(r.rating), 1)::float AS "averageRating",
            COUNT(r.rating_id)::int AS "totalRatings",
            MAX(r.rating) FILTER (WHERE r.user_id = $2) AS "userRating"
     FROM stores s
     LEFT JOIN users o ON o.user_id = s.owner_id
     LEFT JOIN ratings r ON r.store_id = s.store_id
     WHERE s.store_id = $1
     GROUP BY s.store_id, o.name`,
    [storeId, userId]
  );

  const store = storeResult.rows[0];

  if (!store) {
    return { success: false, error: "Store not found" };
  }

  const recentResult = await pool.query(
    `SELECT r.rating_id AS id, u.name AS "userName", r.rating,
            r.updated_at AS "ratedAt"
     FROM ratings r
     JOIN users u ON u.user_id = r.user_id
     WHERE r.store_id = $1
     ORDER BY r.updated_at DESC
     LIMIT 6`,
    [storeId]
  );

  return { success: true, store, recentRatings: recentResult.rows };
}

// Inserts a new rating, or updates it if the user has already rated this store
export async function saveRating(userId, storeId, rating) {
  try {
    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, store_id)
       DO UPDATE SET rating = EXCLUDED.rating, updated_at = CURRENT_TIMESTAMP`,
      [userId, storeId, rating]
    );

    return { success: true };
  } catch (error) {
    if (error.code === FOREIGN_KEY_ERROR) {
      return { success: false, error: "Store not found" };
    }
    throw error;
  }
}