import { cn } from "@/lib/utils";

/**
 * Progress — Aakar Design System
 * ───────────────────────────────
 * AESTHETIC: Used for the Construction Timeline.
 * Clay-to-gold gradient fill conveys warmth and progress.
 */
export function Progress({ value = 0, className, ...props }) {
  return (
    <div
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-sand",
        className,
      )}
      {...props}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-clay-600 to-gold transition-all duration-700 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
