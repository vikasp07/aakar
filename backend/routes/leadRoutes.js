const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");
const { protect } = require("../middleware/auth");

/**
 * Lead Routes — Aakar Group API
 * ─────────────────────────────
 * Public endpoint for form submissions; admin endpoints for pipeline
 * management.
 */

// @route   POST /api/leads
// @desc    Submit a new lead (from website contact / enquiry forms)
// @access  Public
router.post("/", async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ message: "Enquiry submitted successfully", lead });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/leads
// @desc    Get all leads (admin)
// @access  Private — JWT required
router.get("/", protect, async (req, res) => {
  try {
    const { status, sort } = req.query;
    const filter = {};
    if (status) filter.status = status;

    let sortOption = { createdAt: -1 };
    if (sort === "oldest") sortOption = { createdAt: 1 };

    const leads = await Lead.find(filter)
      .populate("property", "title projectName location")
      .sort(sortOption);

    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/leads/:id
// @desc    Update lead status (admin pipeline)
// @access  Private — JWT required
router.put("/:id", protect, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/leads/:id
// @desc    Delete a lead
// @access  Private — JWT required
router.delete("/:id", protect, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
