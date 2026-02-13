import { cn } from "@/lib/utils";

/**
 * Skeleton — Aakar Design System
 * ───────────────────────────────
 * AESTHETIC: Warm shimmer effect using cream/sand tones
 * instead of cold greys — maintaining the earthy palette
 * even during loading states.
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded-2xl bg-gradient-to-r from-sand-light via-cream-200 to-sand-light",
        className,
      )}
      style={{ backgroundSize: "200% 100%" }}
      {...props}
    />
  );
}

/**
 * PropertyCardSkeleton — placeholder during property loading
 */
export function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white/80 shadow-card">
      <Skeleton className="h-56 w-full rounded-none" />
      <div className="space-y-3 p-6">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="mt-4 h-8 w-1/3" />
      </div>
    </div>
  );
}
