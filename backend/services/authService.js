import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import  pool  from "../config/db.js";

export async function loginUser(email, password) {
  const result = await pool.query(
    `SELECT user_id, name, role, password_hash
     FROM users
     WHERE LOWER(email) = LOWER($1)`,
    [email.trim()]
  );

  const dbUser = result.rows[0];

  if (!dbUser) {
    return { success: false, error: "User not found" };
  }

  const isPasswordCorrect = await bcrypt.compare(password, dbUser.password_hash);

  if (!isPasswordCorrect) {
    return { success: false, error: "Wrong password" };
  }

  return {
    success: true,
    user: { id: dbUser.user_id, name: dbUser.name, role: dbUser.role },
  };
}

export function generateToken(user) {
  return jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
}

export async function findUserById(userId) {
  const result = await pool.query(
    "SELECT user_id AS id, name, role FROM users WHERE user_id = $1",
    [userId]
  );

  const user = result.rows[0];

  if (!user) {
    return { success: false, error: "User not found" };
  }

  return { success: true, user };
}

export async function findProfileById(userId) {
  const result = await pool.query(
    "SELECT name, email, address FROM users WHERE user_id = $1",
    [userId]
  );
  const profile = result.rows[0];

  if (!profile) {
    return { success: false, error: "User not found" };
  }

  return { success: true, profile };
}