import pool from "../config/db.js";


const STORE_SORT = { name: "s.name", email: "s.email", address: "s.address", rating: "rating" };
const USER_SORT = { name: "u.name", email: "u.email", address: "u.address", role: "u.role" };

function buildWhere(filterColumns, query) {
  const conditions = [];
  const values = [];

  for (const [key, column] of Object.entries(filterColumns)) {
    if (query[key]) {
      values.push(`%${query[key]}%`);
      conditions.push(`${column} ILIKE $${values.length}`);
    }
  }

  let where = "";
  if (conditions.length > 0) {
    where = `WHERE ${conditions.join(" AND ")}`;
  }

  return { where, values };
}

function buildOrder(sortColumns, query) {
  let column = sortColumns.name;
  if (Object.hasOwn(sortColumns, query.sortBy)) {
    column = sortColumns[query.sortBy];
  }

  let direction = "ASC";
  if (query.order === "desc") {
    direction = "DESC";
  }

  return `ORDER BY ${column} ${direction} NULLS LAST`;
}

export async function getStores(query) {
  const { where, values } = buildWhere(
    { name: "s.name", email: "s.email", address: "s.address" },
    query
  );

  const result = await pool.query(
    `SELECT s.store_id AS id, s.name, s.email, s.address,
            ROUND(AVG(r.rating), 1)::float AS rating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.store_id
     ${where}
     GROUP BY s.store_id
     ${buildOrder(STORE_SORT, query)}`,
    values
  );

  return { success: true, rows: result.rows };
}

export async function getUsers(query) {
  const { where, values } = buildWhere(
    { name: "u.name", email: "u.email", address: "u.address", role: "u.role" },
    query
  );

  const result = await pool.query(
    `SELECT u.user_id AS id, u.name, u.email, u.address, u.role,
            s.name AS "storeName",
            ROUND(AVG(r.rating), 1)::float AS rating
     FROM users u
     LEFT JOIN stores s ON s.owner_id = u.user_id
     LEFT JOIN ratings r ON r.store_id = s.store_id
     ${where}
     GROUP BY u.user_id, s.store_id
     ${buildOrder(USER_SORT, query)}`,
    values
  );

  return { success: true, rows: result.rows };
}