import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useFeaturedProperties } from "@/hooks/useProperties";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * ConstructionTimeline — Interactive Progress Component
 * ─────────────────────────────────────────────────────
 * AESTHETIC RATIONALE:
 * • Horizontal timeline with milestone markers channels a "journey"
 *   metaphor — buyers feel they're part of the building process.
 * • Clay-to-gold gradient progress bar conveys warmth and forward
 *   momentum; completed steps get a solid check for certitude.
 * • Card-based layout per project with progress bars makes scanning
 *   easy — buyers can compare multiple projects at a glance.
 * • Scroll-triggered stagger animation creates a "waterfall" reveal.
 */
export default function ConstructionTimeline() {
  const { properties, loading } = useFeaturedProperties();

  // Only show projects that are actually in construction
  const activeProjects = properties.filter(
    (p) => p.status === "under-construction" || p.status === "upcoming",
  );

  if (!loading && activeProjects.length === 0) return null;

  return (
    <section className="bg-white py-24">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.25em] text-clay-600">
            Live Updates
          </p>
          <h2 className="font-serif text-heading-xl text-charcoal md:text-display-md">
            Construction Progress
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-lighter">
            Track the journey of your future home — updated monthly with on-site
            progress and milestones.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <div key={i} className="space-y-4 rounded-3xl bg-cream-100 p-8">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-full" />
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map((j) => (
                    <Skeleton key={j} className="h-16 w-16 rounded-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Timeline Cards */}
        {!loading && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
            }}
            className="grid gap-8 md:grid-cols-2"
          >
            {activeProjects.map((project) => (
              <motion.div
                key={project._id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="rounded-3xl border border-sand/50 bg-cream-50 p-8 shadow-card transition-shadow hover:shadow-luxury"
              >
                {/* Project Header */}
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <h3 className="font-serif text-heading-md text-charcoal">
                      {project.title}
                    </h3>
                    <p className="text-sm text-charcoal-lighter">
                      {project.location}
                    </p>
                  </div>
                  <span className="text-2xl font-bold text-clay-600">
                    {project.constructionProgress}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-6 mt-4">
                  <Progress value={project.constructionProgress} />
                </div>

                {/* Milestone Timeline */}
                {project.milestones && project.milestones.length > 0 && (
                  <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-0.5 bg-sand" />

                    <ul className="space-y-4">
                      {project.milestones.map((milestone, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          {/* Icon */}
                          <div className="relative z-10 flex-shrink-0">
                            {milestone.completed ? (
                              <CheckCircle2 className="h-6 w-6 text-clay-600" />
                            ) : (
                              <Circle className="h-6 w-6 text-sand-dark" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1">
                            <p
                              className={`text-sm font-medium ${
                                milestone.completed
                                  ? "text-charcoal"
                                  : "text-charcoal-lighter"
                              }`}
                            >
                              {milestone.label}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-charcoal-lighter/70">
                              <Clock className="h-3 w-3" />
                              {new Date(milestone.date).toLocaleDateString(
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
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
