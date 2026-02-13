import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowLeft,
  MapPin,
  Ruler,
  BedDouble,
  Building2,
  Shield,
  CheckCircle2,
  Circle,
  Clock,
  Phone,
  Play,
  Download,
  ChevronRight,
  Eye,
  Star,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useProject } from "@/hooks/useProperties";
import LeadCaptureForm from "@/components/home/LeadCaptureForm";
import SEOHead from "@/components/SEOHead";

/**
 * ProjectPage — Single Project Detail, "Magazine Spread" Layout
 * ══════════════════════════════════════════════════════════════
 *
 * DESIGN PHILOSOPHY:
 * This page is the "hero editorial" — like opening a Lodha or
 * Emaar brochure to a full-page project feature. Every section
 * is designed to build trust and desire:
 *
 * 1. CINEMATIC HERO — parallax image with gradient-to-cream blend
 * 2. EDITORIAL HEADER — serif typography, gold accents, status badge
 * 3. VIDEO/360° SECTION — immersive media (drone/VR placeholder)
 * 4. LOCATION MAP — Leaflet with cream-styled tiles
 * 5. GALLERY — lightbox-ready image grid
 * 6. LEAD CAPTURE — "Unlock Brochure" conversion CTA
 *
 * COLOR RULES ENFORCED:
 *   ✗ NO #FFFFFF — cards use cream-50 (#FAF8F5)
 *   ✗ NO #000000 — overlays use charcoal (#1A1C1E) or slate-900
 *   ✓ Gold (#C5A059) for all CTAs and premium indicators
 */

const statusConfig = {
  "under-construction": { label: "Under Construction", variant: "warning" },
  "ready-to-move": { label: "Ready to Move", variant: "success" },
  upcoming: { label: "Upcoming", variant: "info" },
  "sold-out": { label: "Sold Out", variant: "outline" },
};

/* ── Stagger animation presets ─────────────────────────── */
const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ProjectPage() {
  const { slug } = useParams();
  const { project, loading } = useProject(slug);
  const heroRef = useRef(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  /* ── Scroll-linked parallax for hero image ──────────── */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  if (loading) return <ProjectSkeleton />;
  if (!project) return <NotFound />;

  const status =
    statusConfig[project.status] || statusConfig["under-construction"];

  return (
    <>
      {/* ── Dynamic SEO Meta Tags ────────────────────────── */}
      <SEOHead
        title={`${project.title} — Aakar Group`}
        description={`${project.tagline || project.title} — ${project.propertyType} in ${project.location}. ${project.bhk?.join(", ")} BHK from ${project.priceLabel}. RERA: ${project.reraId || "Applied"}`}
        keywords={`luxury ${project.propertyType} ${project.location}, ${project.bhk?.map((b) => b + " BHK").join(", ")}, Aakar Group, ${project.projectName}`}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-cream"
      >
        {/* ════════════════════════════════════════════════════
         *  SECTION 1 — CINEMATIC HERO (Parallax)
         *  The image moves at 0.7× scroll speed creating depth.
         *  Gradient overlay blends into warm cream — NO white.
         * ════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative h-[70vh] min-h-[500px] overflow-hidden"
        >
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="absolute inset-0 h-[120%]"
          >
            <img
              src={project.images?.[0] || project.thumbnail}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Triple-layer gradient: top vignette + center fade + bottom cream blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-cream via-cream/80 to-transparent" />

          {/* Back navigation — glass pill */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute left-0 top-24 z-10 section-container"
          >
            <Link
              to="/properties"
              className="glass-dark inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-cream-50 transition-all hover:bg-charcoal/60"
            >
              <ArrowLeft className="h-4 w-4" />
              All Projects
            </Link>
          </motion.div>

          {/* Hero badge — floating status indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute right-6 top-24 z-10 sm:right-10"
          >
            <Badge
              variant={status.variant}
              className="px-4 py-1.5 text-sm shadow-lg"
            >
              {status.label}
            </Badge>
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════════════
         *  SECTION 2 — PROJECT EDITORIAL HEADER
         *  Overlaps the hero by -6rem for the "magazine spread"
         *  layered effect. Card uses cream-50 (NOT white).
         * ════════════════════════════════════════════════════ */}
        <section className="relative z-10 -mt-24 section-container pb-20">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* ── Left Column: Rich Content (2/3) ──────── */}
            <div className="lg:col-span-2 space-y-8">
              {/* Main Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="rounded-3xl bg-cream-50 p-8 shadow-luxury sm:p-10"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                      {project.projectName}
                    </p>
                    <h1 className="font-serif text-display-md text-charcoal lg:text-display-lg">
                      {project.title}
                    </h1>
                    {project.tagline && (
                      <p className="text-body-lg italic text-charcoal-lighter">
                        "{project.tagline}"
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-heading-xl text-gold lg:text-display-md">
                      {project.priceLabel}
                    </p>
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                      Starting Price
                    </p>
                  </div>
                </div>

                {/* Divider — gold gradient line */}
                <div className="divider-gold my-6 opacity-40" />

                {/* Meta Chips — project specs at a glance */}
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap gap-3"
                >
                  {[
                    { icon: MapPin, text: project.address || project.location },
                    { icon: Building2, text: project.propertyType },
                    project.bhk?.length > 0 && {
                      icon: BedDouble,
                      text: `${project.bhk.join(", ")} BHK`,
                    },
                    {
                      icon: Ruler,
                      text: project.areaRange
                        ? `${project.areaRange.min} – ${project.areaRange.max} sq ft`
                        : `${project.area} sq ft`,
                    },
                    project.reraId && {
                      icon: Shield,
                      text: `RERA: ${project.reraId}`,
                    },
                  ]
                    .filter(Boolean)
                    .map((chip, i) => (
                      <motion.span
                        key={i}
                        variants={fadeUp}
                        className="inline-flex items-center gap-2 rounded-full bg-cream-200 px-4 py-2 text-sm font-medium text-charcoal-light"
                      >
                        <chip.icon className="h-4 w-4 text-gold" />
                        {chip.text}
                      </motion.span>
                    ))}
                </motion.div>

                {/* About Section */}
                <div className="mt-10">
                  <h2 className="mb-4 font-serif text-heading-lg text-charcoal">
                    About This Project
                  </h2>
                  <p className="text-body-lg leading-relaxed text-charcoal-light">
                    {project.description}
                  </p>
                </div>

                {/* Highlights — gold badges */}
                {project.highlights?.length > 0 && (
                  <div className="mt-10">
                    <h2 className="mb-4 font-serif text-heading-lg text-charcoal">
                      Highlights
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((h) => (
                        <Badge
                          key={h}
                          variant="gold"
                          className="flex items-center gap-1.5"
                        >
                          <Star className="h-3 w-3" />
                          {h}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Amenities — grid cards */}
                {project.amenities?.length > 0 && (
                  <div className="mt-10">
                    <h2 className="mb-4 font-serif text-heading-lg text-charcoal">
                      Amenities
                    </h2>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {project.amenities.map((amenity) => (
                        <motion.div
                          key={amenity}
                          whileHover={{ scale: 1.02 }}
                          className="flex items-center gap-2.5 rounded-2xl bg-cream px-4 py-3.5 text-sm font-medium text-charcoal transition-shadow hover:shadow-card"
                        >
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-gold" />
                          {amenity}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* ── Video / 360° Tour Section ────────────── */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl bg-cream-50 p-8 shadow-luxury sm:p-10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-serif text-heading-lg text-charcoal">
                    Virtual Tour
                  </h2>
                  <Badge variant="gold" className="flex items-center gap-1.5">
                    <Eye className="h-3 w-3" />
                    360° / Drone
                  </Badge>
                </div>

                {/* Video Embed or Placeholder
                 *  Uses the project's videoUrl/dronePreviewUrl if available,
                 *  otherwise shows a cinematic placeholder with play button */}
                {project.videoUrl ? (
                  <div className="relative aspect-video overflow-hidden rounded-2xl">
                    <iframe
                      src={project.videoUrl}
                      title={`${project.title} Virtual Tour`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl bg-slate-800">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} tour preview`}
                      className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/90 shadow-luxury backdrop-blur-sm"
                      >
                        <Play
                          className="h-8 w-8 text-cream-50 ml-1"
                          fill="currentColor"
                        />
                      </motion.div>
                      <p className="mt-4 text-sm font-medium tracking-wide text-cream-200">
                        Drone Flyover Coming Soon
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* ── Construction Progress ───────────────── */}
              {project.status !== "ready-to-move" &&
                project.constructionProgress < 100 && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="rounded-3xl bg-cream-50 p-8 shadow-luxury sm:p-10"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <h2 className="font-serif text-heading-lg text-charcoal">
                        Construction Progress
                      </h2>
                      <span className="font-serif text-heading-xl font-bold text-gold">
                        {project.constructionProgress}%
                      </span>
                    </div>
                    <Progress
                      value={project.constructionProgress}
                      className="mb-8"
                    />

                    {project.milestones?.length > 0 && (
                      <div className="relative">
                        <div className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-0.5 bg-sand" />
                        <ul className="space-y-4">
                          {project.milestones.map((m, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="relative z-10 flex-shrink-0">
                                {m.completed ? (
                                  <CheckCircle2 className="h-6 w-6 text-gold" />
                                ) : (
                                  <Circle className="h-6 w-6 text-sand-dark" />
                                )}
                              </div>
                              <div>
                                <p
                                  className={`text-sm font-medium ${
                                    m.completed
                                      ? "text-charcoal"
                                      : "text-charcoal-lighter"
                                  }`}
                                >
                                  {m.label}
                                </p>
                                <p className="flex items-center gap-1 text-xs text-charcoal-lighter/70">
                                  <Clock className="h-3 w-3" />
                                  {new Date(m.date).toLocaleDateString(
                                    "en-IN",
                                    {
                                      month: "short",
                                      year: "numeric",
                                    },
                                  )}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}

              {/* ── Location Intelligence (Leaflet Map) ── */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl bg-cream-50 p-8 shadow-luxury sm:p-10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-serif text-heading-lg text-charcoal">
                    Location
                  </h2>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-gold">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </span>
                </div>
                <LocationMap project={project} />
                <p className="mt-4 text-sm leading-relaxed text-charcoal-lighter">
                  {project.address || project.location} — strategically located
                  with excellent connectivity to highways, schools, hospitals,
                  and commercial hubs.
                </p>
              </motion.div>

              {/* ── Image Gallery ───────────────────────── */}
              {project.images?.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="rounded-3xl bg-cream-50 p-8 shadow-luxury sm:p-10"
                >
                  <h2 className="mb-6 font-serif text-heading-lg text-charcoal">
                    Gallery
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.images.slice(1).map((img, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="group relative cursor-pointer overflow-hidden rounded-2xl"
                        onClick={() => setLightboxImg(img)}
                      >
                        <img
                          src={img}
                          alt={`${project.title} - ${i + 2}`}
                          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors group-hover:bg-charcoal/20">
                          <Eye className="h-6 w-6 text-cream-50 opacity-0 transition-opacity group-hover:opacity-100" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* ── Right Column: Sticky CTA Sidebar (1/3) ── */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="sticky top-28 space-y-6"
              >
                {/* Price Card — cream-50 with gold accent */}
                <div className="rounded-3xl bg-cream-50 p-8 shadow-luxury">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-charcoal-lighter">
                    Starting From
                  </p>
                  <p className="mt-2 font-serif text-display-md text-gold">
                    {project.priceLabel}
                  </p>
                  {project.bhk?.length > 0 && (
                    <p className="mt-2 text-sm text-charcoal-lighter">
                      {project.bhk.join(", ")} BHK configurations available
                    </p>
                  )}

                  <div className="divider-gold my-6 opacity-30" />

                  {/* Primary CTA — gold magnetic button */}
                  <MagneticButton className="w-full">
                    <Button
                      size="xl"
                      className="w-full bg-gold hover:bg-gold-600 text-cream-50 font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      <Phone className="h-4 w-4" />
                      Schedule a Visit
                    </Button>
                  </MagneticButton>

                  {/* Secondary CTA */}
                  <Button
                    variant="outline"
                    size="lg"
                    className="mt-3 w-full border-sand-dark text-charcoal hover:bg-cream-200"
                  >
                    <Download className="h-4 w-4" />
                    Download Brochure
                  </Button>
                </div>

                {/* Quick Contact Card — dark section */}
                <div className="rounded-3xl bg-slate-800 p-6 text-center">
                  <p className="text-sm text-slate-400">Talk to a specialist</p>
                  <p className="mt-1 font-serif text-xl font-bold text-cream-50">
                    +91 98765 43210
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Mon – Sat, 10 AM – 7 PM
                  </p>
                </div>

                {/* Trust Indicators */}
                <div className="rounded-3xl bg-cream-50 p-6 shadow-card">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-charcoal-lighter">
                    Why Aakar Group
                  </p>
                  <div className="space-y-3">
                    {[
                      "15+ Years of Trust",
                      "2500+ Happy Families",
                      "RERA Registered",
                      "Premium Locations Only",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-sm text-charcoal-light"
                      >
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-gold" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Lead Capture (bottom of page) ────────────── */}
        <LeadCaptureForm
          projectSlug={project.slug}
          projectTitle={project.title}
        />

        {/* ── Lightbox Overlay ──────────────────────────── */}
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
            onClick={() => setLightboxImg(null)}
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute right-4 top-4 rounded-full bg-cream-50/10 p-2 text-cream-50 backdrop-blur-sm hover:bg-cream-50/20"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={lightboxImg}
              alt="Gallery view"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-luxury"
            />
          </motion.div>
        )}
      </motion.div>
    </>
  );
}

/* ══════════════════════════════════════════════════════════════
 * LOCATION MAP — Leaflet with cream-styled tiles
 * ──────────────────────────────────────────────────────────────
 * Uses OpenStreetMap tiles with a warm-toned filter to match
 * the cream aesthetic. Falls back to a styled placeholder if
 * coordinates aren't available.
 * ══════════════════════════════════════════════════════════════ */
function LocationMap({ project }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  /* Default coordinates for Aakar's 3 operating cities */
  const cityCoords = {
    "Navi Mumbai": { lat: 19.033, lng: 73.0297 },
    Nashik: { lat: 19.9975, lng: 73.7898 },
    Indore: { lat: 22.7196, lng: 75.8577 },
  };

  const coords =
    project.mapCoordinates?.lat && project.mapCoordinates?.lng
      ? project.mapCoordinates
      : cityCoords[project.location] || { lat: 19.076, lng: 72.8777 };

  useEffect(() => {
    /* Dynamically import Leaflet to avoid SSR issues */
    if (!mapRef.current || mapInstanceRef.current) return;

    const loadMap = async () => {
      const L =
        await import("https://unpkg.com/leaflet@1.9.4/dist/leaflet-src.esm.js");

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([coords.lat, coords.lng], 14);

      /* Warm-toned map tiles — Stamen Toner Lite gives a
       * minimal, editorial feel that doesn't clash with cream */
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
          maxZoom: 19,
        },
      ).addTo(map);

      /* Custom gold-tinted marker */
      const icon = L.divIcon({
        html: `<div style="
          width: 32px; height: 32px;
          background: #C5A059;
          border: 3px solid #F5F2ED;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          box-shadow: 0 4px 12px rgba(197,160,89,0.4);
        "></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        className: "",
      });

      L.marker([coords.lat, coords.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: 'Playfair Display', serif; color: #1A1C1E; text-align: center; padding: 4px;">
            <b>${project.title}</b><br/>
            <small style="color: #5A5F66;">${project.location}</small>
          </div>`,
        );

      mapInstanceRef.current = map;
    };

    loadMap().catch(() => {
      /* Leaflet failed to load — show static fallback */
      if (mapRef.current) {
        mapRef.current.innerHTML = `
          <div class="flex h-full items-center justify-center text-charcoal-lighter">
            <p class="text-sm">Map loading failed. Location: ${project.location}</p>
          </div>
        `;
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [coords.lat, coords.lng, project.title, project.location]);

  return (
    <div
      ref={mapRef}
      className="h-72 w-full overflow-hidden rounded-2xl bg-cream-200 sm:h-80"
      style={{
        /* CSS filter to give the map a warm, cream-tinted look
         * that matches the rest of the page aesthetic */
        filter: "sepia(10%) saturate(90%) brightness(102%)",
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════
 * MAGNETIC BUTTON — Subtle cursor-following hover effect
 * ──────────────────────────────────────────────────────────────
 * The button "pulls" toward the cursor on hover, creating a
 * tactile, premium feel used by Damac and Apple.
 * ══════════════════════════════════════════════════════════════ */
function MagneticButton({ children, className = "" }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate(0px, 0px)";
    }
  };

  return (
    <div
      ref={ref}
      className={`magnetic-btn ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

/* ── Loading Skeleton — matches new layout structure ───── */
function ProjectSkeleton() {
  return (
    <div className="bg-cream pt-20">
      <Skeleton className="h-[70vh] w-full rounded-none" />
      <div className="section-container -mt-24 grid gap-8 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4 rounded-3xl bg-cream-50 p-10 shadow-luxury">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-80" />
            <Skeleton className="h-5 w-48" />
            <div className="divider-gold my-6 opacity-20" />
            <div className="flex flex-wrap gap-3">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-9 w-28 rounded-full" />
              ))}
            </div>
            <Skeleton className="mt-8 h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <div>
          <div className="rounded-3xl bg-cream-50 p-8 shadow-luxury">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-2 h-12 w-40" />
            <Skeleton className="mt-6 h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 404 Not Found ─────────────────────────────────────── */
function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream text-center">
      <p className="mb-4 text-6xl">🏗️</p>
      <h1 className="font-serif text-display-md text-charcoal">
        Project Not Found
      </h1>
      <p className="mt-4 text-charcoal-lighter">
        The project you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/properties">
        <Button className="mt-8 bg-gold hover:bg-gold-600 text-cream-50">
          <ChevronRight className="h-4 w-4" />
          Browse All Projects
        </Button>
      </Link>
    </div>
  );
}
