import { motion } from "framer-motion";
import { Award, Users, Building, TreePine } from "lucide-react";

/**
 * AboutSection — Aakar Group Story
 * ═══════════════════════════════════
 * Anchored with id="about" for hash navigation.
 */

const stats = [
  { icon: Building, value: "15+", label: "Projects Delivered" },
  { icon: Users, value: "2,500+", label: "Happy Families" },
  { icon: TreePine, value: "50,000+", label: "Trees Planted" },
  { icon: Award, value: "14+", label: "Years of Trust" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream-50 py-28 scroll-mt-24">
      <div className="section-container">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* ── Left — Story ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Our Story
            </p>
            <h2 className="font-serif text-heading-xl text-charcoal md:text-display-md">
              Building Dreams <br />
              Since 2012
            </h2>
            <div className="divider-gold mt-6 max-w-[80px] opacity-40" />

            <p className="mt-8 text-base leading-relaxed text-charcoal-lighter">
              Aakar Group was born from a simple belief — that homes should be
              more than concrete structures. They should be sanctuaries where
              nature meets modern luxury. Every project we undertake is a
              testament to this philosophy.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-lighter">
              From the lush greenery of Nashik to the vibrant cityscapes of Navi
              Mumbai and the emerging corridors of Indore, we craft residences
              that respect the land they stand on. Our commitment to sustainable
              architecture, transparent dealings, and timely delivery has made
              us a trusted name among over 2,500 families.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-lighter">
              Guided by our tagline —{" "}
              <span className="font-medium italic text-charcoal">
                "Nature Distilled, Modern Luxury"
              </span>{" "}
              — we continue to push the boundaries of what residential living
              can be.
            </p>

            {/* Core Values */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                {
                  title: "Transparency",
                  desc: "RERA-compliant, on-time delivery",
                },
                {
                  title: "Sustainability",
                  desc: "Green-certified architecture",
                },
                {
                  title: "Craftsmanship",
                  desc: "Premium finishes, timeless design",
                },
                {
                  title: "Community",
                  desc: "Vibrant neighborhoods, lasting bonds",
                },
              ].map((val) => (
                <div key={val.title} className="rounded-2xl bg-cream p-4">
                  <p className="text-sm font-semibold text-charcoal">
                    {val.title}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-lighter">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right — Stats + Image ─────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Hero image placeholder */}
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="Aakar Group — modern architecture"
                className="h-[360px] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-heading-md text-cream-50">
                  Nature Distilled,
                </p>
                <p className="font-serif text-heading-md text-gold-200">
                  Modern Luxury.
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="rounded-2xl border border-cream-200 bg-cream p-6 text-center"
                >
                  <stat.icon className="mx-auto mb-3 h-6 w-6 text-gold" />
                  <p className="font-serif text-heading-lg text-charcoal">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-lighter">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
