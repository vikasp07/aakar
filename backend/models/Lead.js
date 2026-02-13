const mongoose = require("mongoose");

/**
 * Lead Schema — Aakar Group
 * ─────────────────────────
 * Captures prospect enquiries from the website.
 * Feeds the internal Lead Management dashboard.
 */
const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    /* Which property / project the lead is interested in */
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
    },
    message: String,

    /* Lead pipeline status */
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "converted", "lost"],
      default: "new",
    },
    source: {
      type: String,
      enum: ["website", "referral", "advertisement", "walk-in"],
      default: "website",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Lead", leadSchema);
