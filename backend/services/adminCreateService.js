import bcrypt from "bcrypt";
import pool from "../config/db.js";

const DUPLICATE_KEY = "23505";

async function insertUser(db, user, role) {
  const passwordHash = await bcrypt.hash(user.password, 10);

  const result = await db.query(
    `INSERT INTO users (name, email, password_hash, address, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING user_id AS id`,
    [user.name.trim(), user.email.trim().toLowerCase(), passwordHash, user.address.trim(), role]
  );

  return result.rows[0].id;
}

export async function createUser(user, role) {
  try {
    const id = await insertUser(pool, user, role);
    return { success: true, id };
  } catch (error) {
    if (error.code === DUPLICATE_KEY) {
      return { success: false, error: "This email is already registered" };
    }
    throw error;
  }
}

// Owner and store are saved together, or not at all
export async function createStoreWithOwner(owner, store) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const ownerId = await insertUser(client, owner, "STORE_OWNER");

    await client.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)`,
      [store.name.trim(), store.email.trim().toLowerCase(), store.address.trim(), ownerId]
    );

    await client.query("COMMIT");
    return { success: true };
  } catch (error) {
    await client.query("ROLLBACK");

    if (error.code === DUPLICATE_KEY) {
      return { success: false, error: "Owner email or store email is already in use" };
    }
    throw error;
  } finally {
    client.release();
  }
}