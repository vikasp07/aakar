import { cn } from "@/lib/utils";

/**
 * Badge — Aakar Design System
 * ────────────────────────────
 * AESTHETIC: Pill-shaped micro-labels. Clay for featured,
 * green for ready-to-move, amber for under-construction.
 */
const badgeVariants = {
  default: "bg-clay-100 text-clay-700",
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  info: "bg-sky-100 text-sky-700",
  gold: "bg-gold/10 text-gold-dark",
  outline: "border border-sand text-charcoal-lighter",
};

export function Badge({ variant = "default", className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  );
}
