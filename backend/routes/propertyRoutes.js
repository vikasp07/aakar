const express = require("express");
const router = express.Router();
const Property = require("../models/Property");
const { protect } = require("../middleware/auth");

/**
 * Property Routes — Aakar Group API
 * ──────────────────────────────────
 * Supports real-time filtering by location, BHK, status, price range,
 * and property type — used by the glassmorphic "AI-Smart Search" bar
 * on the frontend.
 */

// ───────────────────────────────────────────────────────────────────
// @route   GET /api/properties
// @desc    Get all properties with dynamic filtering & sorting
// @access  Public
// ───────────────────────────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const {
      location, // "Navi Mumbai" | "Nashik" | "Indore"
      bhk, // e.g. "2" or "2,3"
      status, // "upcoming" | "under-construction" | "ready-to-move"
      type, // "apartment" | "villa" | …
      minPrice,
      maxPrice,
      featured,
      search, // free-text search on title / projectName
      sort, // "price_asc" | "price_desc" | "newest"
      page,
      limit,
    } = req.query;

    const filter = { listed: true };

    /* Location filter — supports comma-separated multi-select */
    if (location) {
      const locations = location.split(",").map((l) => l.trim());
      filter.location = { $in: locations };
    }

    /* BHK filter — matches any property that offers the requested config */
    if (bhk) {
      const bhkValues = bhk.split(",").map(Number);
      filter.bhk = { $in: bhkValues };
    }

    /* Status filter */
    if (status) filter.status = status;

    /* Property type filter */
    if (type) filter.propertyType = type;

    /* Price range filter */
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    /* Featured only */
    if (featured === "true") filter.featured = true;

    /* Text search on title / projectName */
    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [{ title: regex }, { projectName: regex }];
    }

    /* Sorting */
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };

    /* Pagination */
    const pageNum = parseInt(page) || 1;
    const perPage = parseInt(limit) || 12;
    const skip = (pageNum - 1) * perPage;

    const [properties, total] = await Promise.all([
      Property.find(filter).sort(sortOption).skip(skip).limit(perPage),
      Property.countDocuments(filter),
    ]);

    res.json({
      properties,
      page: pageNum,
      totalPages: Math.ceil(total / perPage),
      totalResults: total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   GET /api/properties/featured
// @desc    Get featured / signature projects for Bento grid
// @access  Public
// ───────────────────────────────────────────────────────────────────
router.get("/featured", async (req, res) => {
  try {
    const properties = await Property.find({ featured: true, listed: true })
      .sort({ createdAt: -1 })
      .limit(6);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   GET /api/properties/locations
// @desc    Aggregate property count per location (for location cards)
// @access  Public
// ───────────────────────────────────────────────────────────────────
router.get("/locations", async (req, res) => {
  try {
    const stats = await Property.aggregate([
      { $match: { listed: true } },
      { $group: { _id: "$location", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   GET /api/properties/:slug
// @desc    Get single property by slug (for Project Details page)
// @access  Public
// ───────────────────────────────────────────────────────────────────
router.get("/:slug", async (req, res) => {
  try {
    const property =
      (await Property.findOne({ slug: req.params.slug })) ||
      (await Property.findById(req.params.slug));
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   POST /api/properties
// @desc    Create a property
// @access  Private (admin) — JWT required
// ───────────────────────────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   PUT /api/properties/:id
// @desc    Update a property
// @access  Private (admin) — JWT required
// ───────────────────────────────────────────────────────────────────
router.put("/:id", protect, async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ───────────────────────────────────────────────────────────────────
// @route   DELETE /api/properties/:id
// @desc    Delete a property
// @access  Private (admin) — JWT required
// ───────────────────────────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json({ message: "Property removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
