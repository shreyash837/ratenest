import { findUserById, generateToken, loginUser } from "../services/authService.js";
import pool from "../config/db.js";
import { createUser } from "../services/adminCreateService.js";
import { getPasswordError, getProfileError } from "../utils/validators.js";
import { findProfileById } from "../services/authService.js";

export async function login(req, res) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const result = await loginUser(email, password);

  if (!result.success) {
    console.warn("Login failed:", result.error);
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = generateToken(result.user);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });

  return res.json({ user: result.user });
}

export async function getCurrentUser(req, res) {
  const result = await findUserById(req.auth.userId);

  if (!result.success) {
    return res.status(401).json({ message: "Please sign in again" });
  }

  return res.json({ user: result.user });
}

export function logout(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.json({ message: "Logged out successfully" });
}

export async function signup(req, res) {
  const body = req.body || {};
  const validationError = getProfileError(body) || getPasswordError(body.password);

  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  // Public signup can only create normal users
  const result = await createUser(body, "USER");

  if (!result.success) {
    return res.status(409).json({ message: result.error });
  }

  return res.status(201).json({ message: "Account created successfully" });
}

export async function getProfile(req, res) {
  const result = await findProfileById(req.auth.userId);

  if (!result.success) {
    return res.status(404).json({ message: result.error });
  }

  return res.json(result.profile);
}