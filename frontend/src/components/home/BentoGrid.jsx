import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, MapPin, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useFeaturedProperties } from "@/hooks/useProperties";
import { PropertyCardSkeleton } from "@/components/ui/skeleton";

/**
 * BentoGrid — Signature Projects Showcase
 * ═══════════════════════════════════════════
 *
 * DESIGN PHILOSOPHY:
 * Bento-style asymmetric grid (Apple-inspired 2026 trend)
 * creates visual rhythm — a large hero card commands attention,
 * while smaller supporting cards invite exploration.
 *
 * MOTION DESIGN:
 * • Section-level parallax — grid moves slightly against scroll
 * • Card-level stagger — cards reveal sequentially on viewport entry
 * • Hover parallax-lite — image scales 1.08× (restrained luxury)
 * • Price/tagline reveal — slides up on hover (progressive disclosure)
 *
 * COLOR MANDATE:
 *   ✗ NO #000000 overlays — uses charcoal (#1A1C1E)
 *   ✓ Gold (#C5A059) for price and accent text
 *   ✓ Cream (#F5F2ED) as section background
 */

const statusBadge = {
  "under-construction": { label: "Under Construction", variant: "warning" },
  "ready-to-move": { label: "Ready to Move", variant: "success" },
  upcoming: { label: "Upcoming", variant: "info" },
  "sold-out": { label: "Sold Out", variant: "outline" },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function BentoGrid() {
  const { properties, loading } = useFeaturedProperties();
  const sectionRef = useRef(null);

  /* Section-level parallax — subtle upward drift on scroll */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const sectionY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} className="bg-cream py-28 overflow-hidden">
      <div className="section-container">
        {/* Section Header — editorial style */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Portfolio
          </p>
          <h2 className="font-serif text-heading-xl text-charcoal md:text-display-md">
            Signature Projects
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-lighter">
            Each project is a masterpiece of design, engineering, and nature —
            explore our landmark developments.
          </p>
          <div className="divider-gold mx-auto mt-8 max-w-xs opacity-40" />
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Bento Grid — parallax-wrapped */}
        {!loading && properties.length > 0 && (
          <motion.div style={{ y: sectionY }}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid auto-rows-[280px] gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {properties.map((project, index) => (
                <motion.div
                  key={project._id}
                  variants={itemVariants}
                  className={index === 0 ? "md:col-span-2 md:row-span-2" : ""}
                >
                  <BentoCard project={project} isHero={index === 0} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/**
 * BentoCard — Individual project cell
 * Hover: image scales + info overlay reveals price
 */
function BentoCard({ project, isHero = false }) {
  const status =
    statusBadge[project.status] || statusBadge["under-construction"];

  return (
    <Link
      to={`/project/${project.slug}`}
      className="group relative block h-full overflow-hidden rounded-3xl bg-slate-900"
    >
      {/* Image — parallax-lite scale on hover */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        loading="lazy"
      />

      {/* Gradient overlay — uses charcoal NOT black */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent transition-colors duration-500 group-hover:from-charcoal/90" />

      {/* Status badge — top-left */}
      <div className="absolute left-4 top-4 z-10">
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      {/* Arrow icon — top-right, appears on hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
      >
        <ArrowUpRight className="h-5 w-5 text-cream-50" />
      </motion.div>

      {/* Bottom content — project info */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-gold-200">
          {project.projectName}
        </p>
        <h3
          className={`font-serif font-bold text-cream-50 ${
            isHero ? "text-heading-lg md:text-heading-xl" : "text-heading-md"
          }`}
        >
          {project.title}
        </h3>

        {/* Meta line */}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-cream-300/70">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {project.location}
          </span>
          <span className="flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5" />
            {project.propertyType}
          </span>
          {project.bhk?.length > 0 && <span>{project.bhk.join(", ")} BHK</span>}
        </div>

        {/* Price + tagline — revealed on hover */}
        <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100">
          <p className="text-lg font-semibold text-gold">
            {project.priceLabel}
          </p>
          {project.tagline && (
            <p className="mt-1 text-xs italic text-cream-300/50">
              "{project.tagline}"
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
