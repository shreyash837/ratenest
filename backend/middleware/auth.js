import jwt from "jsonwebtoken";

// Checks that the request has a valid login token
export function requireAuth(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Please sign in to continue" });
  }

  try {
    req.auth = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res
      .status(401)
      .json({ message: "Your session has expired. Please sign in again." });
  }

  return next();
}

// Allows only the given roles to access a route
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.auth.role)) {
      return res
        .status(403)
        .json({ message: "You don't have permission to do this" });
    }

    return next();
  };
}