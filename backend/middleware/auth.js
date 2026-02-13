const jwt = require("jsonwebtoken");

/**
 * Auth Middleware — Aakar Group Admin API
 * ═══════════════════════════════════════════
 *
 * JWT-based authentication guard for admin routes.
 * Protects CRUD operations on Properties and Leads.
 *
 * FLOW:
 * 1. Client sends `Authorization: Bearer <token>` header
 * 2. Middleware verifies token with JWT_SECRET
 * 3. Decoded admin payload attached to `req.admin`
 * 4. If invalid → 401 Unauthorized response
 *
 * USAGE:
 *   const { protect } = require("../middleware/auth");
 *   router.post("/", protect, createProperty);
 *
 * SECURITY NOTES:
 * - Token expires in 7 days (configurable via JWT_EXPIRE)
 * - In production: use HTTP-only cookies, rotate secrets,
 *   implement refresh tokens, and add rate limiting.
 */

const protect = async (req, res, next) => {
  let token;

  /* Extract Bearer token from Authorization header */
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      message: "Not authorized — no token provided",
    });
  }

  try {
    /* Verify token and extract admin payload */
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "aakar-dev-secret-change-in-production",
    );

    /* Attach admin info to request for downstream use */
    req.admin = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role || "admin",
    };

    next();
  } catch (error) {
    /* Token invalid, expired, or tampered with */
    const message =
      error.name === "TokenExpiredError"
        ? "Not authorized — token expired"
        : "Not authorized — invalid token";

    return res.status(401).json({ message });
  }
};

/**
 * Generate JWT token for an admin user.
 * @param {Object} admin - { id, email, role }
 * @returns {string} Signed JWT token
 */
const generateToken = (admin) => {
  return jwt.sign(
    { id: admin._id || admin.id, email: admin.email, role: admin.role },
    process.env.JWT_SECRET || "aakar-dev-secret-change-in-production",
    { expiresIn: process.env.JWT_EXPIRE || "7d" },
  );
};

module.exports = { protect, generateToken };
