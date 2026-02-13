const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");
const { generateToken } = require("../middleware/auth");

/**
 * Auth Routes — Aakar Group Admin API
 * ═══════════════════════════════════════
 *
 * Authentication endpoints for the admin panel.
 * Only admins can register (in production, registration would
 * be restricted to superadmins or done via CLI seed script).
 */

// ───────────────────────────────────────────────────────────
// @route   POST /api/auth/register
// @desc    Register a new admin
// @access  Public (restrict in production)
// ───────────────────────────────────────────────────────────
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    /* Check if admin already exists */
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res
        .status(400)
        .json({ message: "Admin with this email already exists" });
    }

    /* Create admin (password hashed via pre-save hook) */
    const admin = await Admin.create({ name, email, password });

    /* Return JWT token for immediate authentication */
    const token = generateToken(admin);

    res.status(201).json({
      message: "Admin registered successfully",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────
// @route   POST /api/auth/login
// @desc    Authenticate admin & return JWT
// @access  Public
// ───────────────────────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    /* Validate input */
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password" });
    }

    /* Find admin and explicitly select password field */
    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    /* Verify password */
    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    /* Generate and return token */
    const token = generateToken(admin);

    res.json({
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────
// @route   GET /api/auth/me
// @desc    Get current admin profile (requires token)
// @access  Private
// ───────────────────────────────────────────────────────────
const { protect } = require("../middleware/auth");

router.get("/me", protect, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.json({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
