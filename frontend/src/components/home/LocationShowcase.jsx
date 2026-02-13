import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * LocationShowcase — City Cards for Navi Mumbai, Nashik, Indore
 * ──────────────────────────────────────────────────────────────
 * AESTHETIC RATIONALE:
 * • Each location gets a full-height editorial card with a
 *   signature city image — the 3-column layout feels like
 *   a luxury travel brochure.
 * • Hover reveal (location description + CTA) creates
 *   interactivity without clutter on first glance.
 * • Earthy gradient overlays keep images on-brand (slate/clay).
 * • Parallax-lite scale transform adds subtle depth.
 */
const locations = [
  {
    city: "Navi Mumbai",
    tagline: "The New Skyline",
    description:
      "Quality residences in Kharghar, Panvel & Taloja — India's fastest-growing planned city.",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80",
    projects: 4,
  },
  {
    city: "Mumbai",
    tagline: "The Heart of Maharashtra",
    description:
      "Affordable to mid-segment apartments in Goregaon and Palghar.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    projects: 2,
  },
  {
    city: "Thane",
    tagline: "The City of Lakes",
    description:
      "Well-connected residential projects in Thane West with modern amenities.",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    projects: 2,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function LocationShowcase() {
  return (
    <section className="bg-cream-100 py-24">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.25em] text-clay-600">
            Presence
          </p>
          <h2 className="font-serif text-heading-xl text-charcoal md:text-display-md">
            Our Locations
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-lighter">
            Three vibrant cities. One vision of elevated living.
          </p>
        </motion.div>

        {/* Location Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {locations.map((loc) => (
            <motion.div key={loc.city} variants={cardVariants}>
              <Link
                to={`/properties?location=${encodeURIComponent(loc.city)}`}
                className="group relative block h-[420px] overflow-hidden rounded-3xl"
              >
                {/* Background Image */}
                <img
                  src={loc.image}
                  alt={loc.city}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="flex items-center gap-2 text-gold-light">
                    <MapPin className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-widest">
                      {loc.city}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-heading-lg text-white">
                    {loc.tagline}
                  </h3>

                  {/* Reveal on hover */}
                  <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    <p className="text-sm leading-relaxed text-cream-300/80">
                      {loc.description}
                    </p>
                    <p className="mt-2 text-xs text-cream-300/60">
                      {loc.projects} active projects
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-clay-300 transition-colors group-hover:text-clay-200">
                    Explore <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
