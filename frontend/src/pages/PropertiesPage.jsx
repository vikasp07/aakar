import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Building2, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PropertyCardSkeleton } from "@/components/ui/skeleton";
import { useProperties } from "@/hooks/useProperties";

/**
 * PropertiesPage — Filterable Listing Grid
 * ─────────────────────────────────────────
 * AESTHETIC RATIONALE:
 * • Top filter bar uses pill-shaped toggles (clay accent on active)
 *   for a tactile, app-like feel.
 * • Property cards follow the same visual language as the Bento grid
 *   but in a uniform 3-column layout for scanability.
 * • Skeleton loaders maintain layout integrity during API calls.
 */

const locations = ["Navi Mumbai", "Nashik", "Indore"];
const types = ["apartment", "villa", "penthouse", "plot", "commercial"];
const statusOptions = [
  { value: "under-construction", label: "Under Construction" },
  { value: "ready-to-move", label: "Ready to Move" },
  { value: "upcoming", label: "Upcoming" },
];

const statusBadge = {
  "under-construction": { label: "Under Construction", variant: "warning" },
  "ready-to-move": { label: "Ready to Move", variant: "success" },
  upcoming: { label: "Upcoming", variant: "info" },
  "sold-out": { label: "Sold Out", variant: "outline" },
};

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    bhk: searchParams.get("bhk") || "",
    status: searchParams.get("status") || "",
  });

  const { properties, loading, totalResults } = useProperties(filters);

  // Sync URL params with filters
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? "" : value,
    }));
  };

  const clearFilters = () => {
    setFilters({ location: "", type: "", bhk: "", status: "" });
  };

  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-cream pt-24"
    >
      <div className="section-container py-12">
        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Explore
          </p>
          <h1 className="font-serif text-display-md text-charcoal">
            All Projects
          </h1>
          <p className="mt-2 text-charcoal-lighter">
            {totalResults} {totalResults === 1 ? "project" : "projects"} found
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10 space-y-4">
          {/* Location */}
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
              <MapPin className="h-3.5 w-3.5" /> Location
            </p>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <button
                  key={loc}
                  onClick={() => updateFilter("location", loc)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filters.location === loc
                      ? "bg-gold text-cream-50"
                      : "bg-cream-50 text-charcoal-light hover:bg-cream-200"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Type */}
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
              <Building2 className="h-3.5 w-3.5" /> Type
            </p>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => updateFilter("type", t)}
                  className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                    filters.type === t
                      ? "bg-gold text-cream-50"
                      : "bg-cream-50 text-charcoal-light hover:bg-cream-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Status
            </p>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((s) => (
                <button
                  key={s.value}
                  onClick={() => updateFilter("status", s.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filters.status === s.value
                      ? "bg-gold text-cream-50"
                      : "bg-cream-50 text-charcoal-light hover:bg-cream-200"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clear */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm text-gold hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear all filters
            </button>
          )}
        </div>

        {/* Property Grid */}
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-heading-lg text-charcoal">
              No projects found
            </p>
            <p className="mt-2 text-charcoal-lighter">
              Try adjusting your filters.
            </p>
            <Button onClick={clearFilters} className="mt-6">
              Clear Filters
            </Button>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {properties.map((project) => (
              <motion.div
                key={project._id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <PropertyCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/**
 * PropertyCard — Grid card (consistent height) used in the
 * listing page. Similar to BentoCard but uniform aspect ratio.
 */
function PropertyCard({ project }) {
  const status =
    statusBadge[project.status] || statusBadge["under-construction"];

  return (
    <Link
      to={`/project/${project.slug}`}
      className="group block overflow-hidden rounded-3xl bg-cream-50 shadow-card transition-shadow hover:shadow-luxury"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3">
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">
          {project.projectName}
        </p>
        <h3 className="mt-1 font-serif text-heading-md text-charcoal">
          {project.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-charcoal-lighter">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {project.location}
          </span>
          {project.bhk?.length > 0 && <span>{project.bhk.join(", ")} BHK</span>}
          <span>{project.area} sq ft</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-sand pt-4">
          <p className="font-serif text-lg font-bold text-gold">
            {project.priceLabel}
          </p>
          <span className="text-xs font-medium text-gold opacity-0 transition-opacity group-hover:opacity-100">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
