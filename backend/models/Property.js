const mongoose = require("mongoose");

/**
 * Property Schema — Aakar Group
 * ─────────────────────────────
 * Enhanced for luxury real-estate: supports BHK config, construction
 * progress tracking, project branding, and multi-location filtering
 * (Navi Mumbai · Nashik · Indore).
 */
const propertySchema = new mongoose.Schema(
  {
    /* ── Core Identity ─────────────────────────────────── */
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    projectName: {
      type: String,
      required: [true, "Please add a project name"],
      trim: true,
    },
    tagline: String, // e.g. "Where Nature Meets Luxury"
    description: {
      type: String,
      required: [true, "Please add a description"],
    },

    /* ── Pricing & Config ──────────────────────────────── */
    price: {
      type: Number,
      required: [true, "Please add a price"],
    },
    priceLabel: String, // e.g. "₹1.2 Cr Onwards"
    bhk: {
      type: [Number], // e.g. [1, 2, 3]
      required: [true, "Please specify BHK options"],
    },
    area: {
      type: Number, // sq ft
      required: [true, "Please add area in sq ft"],
    },
    areaRange: {
      min: Number,
      max: Number,
    },

    /* ── Location (filterable) ─────────────────────────── */
    location: {
      type: String,
      required: [true, "Please add a location"],
      enum: ["Navi Mumbai", "Nashik", "Indore"],
    },
    address: String,
    mapCoordinates: {
      lat: Number,
      lng: Number,
    },

    /* ── Classification ────────────────────────────────── */
    propertyType: {
      type: String,
      enum: [
        "apartment",
        "villa",
        "penthouse",
        "plot",
        "commercial",
        "townhouse",
      ],
      default: "apartment",
    },
    status: {
      type: String,
      enum: ["upcoming", "under-construction", "ready-to-move", "sold-out"],
      default: "under-construction",
    },

    /* ── Construction Progress ─────────────────────────── */
    constructionProgress: {
      type: Number, // 0 – 100
      default: 0,
      min: 0,
      max: 100,
    },
    milestones: [
      {
        label: String, // e.g. "Foundation Complete"
        date: Date,
        completed: { type: Boolean, default: false },
      },
    ],

    /* ── Media ──────────────────────────────────────────── */
    thumbnail: String,
    images: [String],
    videoUrl: String, // hero / drone footage
    dronePreviewUrl: String, // short clip for hover

    /* ── Amenities & Highlights ────────────────────────── */
    amenities: [String],
    highlights: [String], // e.g. "Sea-facing", "RERA Registered"
    reraId: String,

    /* ── Visibility ────────────────────────────────────── */
    featured: { type: Boolean, default: false },
    listed: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

// Auto-generate slug from title
propertySchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  next();
});

module.exports = mongoose.model("Property", propertySchema);
