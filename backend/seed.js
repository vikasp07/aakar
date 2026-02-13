/**
 * Seed Script — Aakar Group
 * ─────────────────────────
 * Populates the database with Aakar's signature projects across
 * Navi Mumbai, Nashik, and Indore. Run with: node seed.js
 */
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Property = require("./models/Property");

dotenv.config();

const properties = [
  {
    title: "Aakar Celestial",
    projectName: "Aakar Celestial",
    tagline: "Where the sky meets luxury",
    description:
      "Premium sky-rise residences offering panoramic views of the Navi Mumbai skyline. Aakar Celestial combines biophilic design with world-class amenities — rooftop infinity pool, Japanese zen garden, and private cinema.",
    price: 12500000,
    priceLabel: "₹1.25 Cr Onwards",
    bhk: [2, 3, 4],
    area: 1250,
    areaRange: { min: 1050, max: 2400 },
    location: "Navi Mumbai",
    address: "Sector 15, Kharghar, Navi Mumbai",
    propertyType: "apartment",
    status: "under-construction",
    constructionProgress: 68,
    milestones: [
      {
        label: "Land Acquisition",
        date: new Date("2023-03-01"),
        completed: true,
      },
      {
        label: "Foundation Complete",
        date: new Date("2023-11-15"),
        completed: true,
      },
      {
        label: "Structure – 20 Floors",
        date: new Date("2024-08-01"),
        completed: true,
      },
      {
        label: "Interior Finishing",
        date: new Date("2025-06-01"),
        completed: false,
      },
      { label: "Handover", date: new Date("2026-12-01"), completed: false },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    amenities: [
      "Infinity Pool",
      "Zen Garden",
      "Private Cinema",
      "Concierge",
      "EV Charging",
      "Co-working Space",
    ],
    highlights: [
      "Sea-Facing",
      "RERA Registered",
      "Green Building Certified",
      "Smart Home Ready",
    ],
    reraId: "P52100028732",
    featured: true,
    listed: true,
  },
  {
    title: "Casa Grande",
    projectName: "Aakar Casa Grande",
    tagline: "Grand living, naturally",
    description:
      "Sprawling luxury villas nestled amidst 12 acres of curated landscapes in Nashik's wine country. Casa Grande reimagines suburban grandeur with private gardens, terracotta courtyards, and vineyard views.",
    price: 25000000,
    priceLabel: "₹2.5 Cr Onwards",
    bhk: [3, 4, 5],
    area: 3200,
    areaRange: { min: 2800, max: 5500 },
    location: "Nashik",
    address: "Sula Vineyards Road, Gangapur, Nashik",
    propertyType: "villa",
    status: "ready-to-move",
    constructionProgress: 100,
    milestones: [
      {
        label: "Land Acquisition",
        date: new Date("2022-01-15"),
        completed: true,
      },
      {
        label: "Foundation Complete",
        date: new Date("2022-09-01"),
        completed: true,
      },
      {
        label: "Structure Complete",
        date: new Date("2023-06-01"),
        completed: true,
      },
      {
        label: "Landscaping & Finishing",
        date: new Date("2024-03-01"),
        completed: true,
      },
      { label: "Handover", date: new Date("2024-09-01"), completed: true },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    ],
    amenities: [
      "Private Garden",
      "Club House",
      "Tennis Court",
      "Wine Cellar",
      "Heated Pool",
      "Jogging Trail",
    ],
    highlights: [
      "Vineyard View",
      "RERA Registered",
      "Vastu Compliant",
      "Gated Community",
    ],
    reraId: "P52100031456",
    featured: true,
    listed: true,
  },
  {
    title: "Aakar Horizon",
    projectName: "Aakar Horizon",
    tagline: "Elevate your everyday",
    description:
      "Contemporary high-rise living in the heart of Indore's emerging tech corridor. Aakar Horizon offers smart-home-enabled residences with AI-managed energy systems and a stunning rooftop observatory.",
    price: 7500000,
    priceLabel: "₹75 L Onwards",
    bhk: [1, 2, 3],
    area: 850,
    areaRange: { min: 650, max: 1800 },
    location: "Indore",
    address: "Super Corridor, Indore",
    propertyType: "apartment",
    status: "under-construction",
    constructionProgress: 42,
    milestones: [
      {
        label: "Land Acquisition",
        date: new Date("2024-01-10"),
        completed: true,
      },
      {
        label: "Foundation Complete",
        date: new Date("2024-09-01"),
        completed: true,
      },
      {
        label: "Structure – 10 Floors",
        date: new Date("2025-08-01"),
        completed: false,
      },
      {
        label: "Interior Finishing",
        date: new Date("2026-06-01"),
        completed: false,
      },
      { label: "Handover", date: new Date("2027-03-01"), completed: false },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200&q=80",
    ],
    amenities: [
      "Smart Home",
      "Rooftop Observatory",
      "Gym",
      "Co-working Hub",
      "EV Charging",
      "Amphitheatre",
    ],
    highlights: [
      "Tech Corridor Location",
      "RERA Registered",
      "AI Energy Management",
      "5-Star GRIHA Rating",
    ],
    reraId: "P52100039872",
    featured: true,
    listed: true,
  },
  {
    title: "Aakar Verdant",
    projectName: "Aakar Verdant",
    tagline: "Nature distilled into home",
    description:
      "An eco-luxury township spread across 25 acres in Panvel, Navi Mumbai. Verdant is designed around a central 5-acre forest reserve with tree-house-inspired penthouses and cascading water features.",
    price: 9500000,
    priceLabel: "₹95 L Onwards",
    bhk: [2, 3],
    area: 1100,
    areaRange: { min: 980, max: 2100 },
    location: "Navi Mumbai",
    address: "Panvel, Navi Mumbai",
    propertyType: "apartment",
    status: "upcoming",
    constructionProgress: 5,
    milestones: [
      { label: "RERA Approval", date: new Date("2025-11-01"), completed: true },
      {
        label: "Land Development",
        date: new Date("2026-04-01"),
        completed: false,
      },
      { label: "Foundation", date: new Date("2026-12-01"), completed: false },
      { label: "Structure", date: new Date("2028-01-01"), completed: false },
      { label: "Handover", date: new Date("2029-06-01"), completed: false },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    amenities: [
      "Forest Reserve",
      "Waterfall Lounge",
      "Yoga Deck",
      "Organic Farm",
      "Butterfly Garden",
      "EV Hub",
    ],
    highlights: [
      "Eco Township",
      "5-Acre Forest",
      "Net Zero Ready",
      "RERA Registered",
    ],
    reraId: "P52100041200",
    featured: true,
    listed: true,
  },
  {
    title: "Aakar Business Bay",
    projectName: "Aakar Business Bay",
    tagline: "Where ambition finds its address",
    description:
      "Grade-A commercial spaces in Indore's bustling business district. Designed for startups and enterprises alike with plug-and-play offices, sky lounges, and dedicated broadband backbone.",
    price: 5500000,
    priceLabel: "₹55 L Onwards",
    bhk: [],
    area: 500,
    areaRange: { min: 350, max: 5000 },
    location: "Indore",
    address: "Vijay Nagar, Indore",
    propertyType: "commercial",
    status: "ready-to-move",
    constructionProgress: 100,
    milestones: [
      {
        label: "Construction Start",
        date: new Date("2022-06-01"),
        completed: true,
      },
      {
        label: "Structure Complete",
        date: new Date("2023-08-01"),
        completed: true,
      },
      {
        label: "Fit-out Complete",
        date: new Date("2024-04-01"),
        completed: true,
      },
      { label: "Operational", date: new Date("2024-07-01"), completed: true },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    ],
    amenities: [
      "Sky Lounge",
      "Cafeteria",
      "Conference Centre",
      "Parking",
      "24/7 Security",
      "Power Backup",
    ],
    highlights: [
      "Grade A Office",
      "LEED Certified",
      "Plug & Play",
      "Metro Adjacent",
    ],
    reraId: "P52100035501",
    featured: true,
    listed: true,
  },
  {
    title: "Aakar Serenity",
    projectName: "Aakar Serenity",
    tagline: "Calm is a luxury",
    description:
      "Boutique low-rise residences surrounded by the Sahyadri hills of Nashik. Only 40 exclusive units with private terraces, meditation pods, and an Ayurvedic wellness centre.",
    price: 15000000,
    priceLabel: "₹1.5 Cr Onwards",
    bhk: [3, 4],
    area: 2200,
    areaRange: { min: 1800, max: 3200 },
    location: "Nashik",
    address: "Trimbak Road, Nashik",
    propertyType: "apartment",
    status: "under-construction",
    constructionProgress: 55,
    milestones: [
      {
        label: "Land Acquisition",
        date: new Date("2023-06-01"),
        completed: true,
      },
      {
        label: "Foundation Complete",
        date: new Date("2024-02-01"),
        completed: true,
      },
      {
        label: "Structure Complete",
        date: new Date("2025-04-01"),
        completed: true,
      },
      {
        label: "Interior & Landscape",
        date: new Date("2026-02-01"),
        completed: false,
      },
      { label: "Handover", date: new Date("2026-10-01"), completed: false },
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=80",
    ],
    amenities: [
      "Wellness Centre",
      "Meditation Pod",
      "Infinity Pool",
      "Library",
      "Organic Kitchen",
      "Stargazing Deck",
    ],
    highlights: [
      "Hill View",
      "Only 40 Units",
      "Ayurvedic Spa",
      "RERA Registered",
    ],
    reraId: "P52100037890",
    featured: true,
    listed: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding…");

    await Property.deleteMany({});
    console.log("Cleared existing properties");

    await Property.insertMany(properties);
    console.log(`Seeded ${properties.length} properties ✓`);

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDB();
