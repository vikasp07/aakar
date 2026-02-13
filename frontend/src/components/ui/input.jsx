import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Input — Aakar Design System
 * ────────────────────────────
 * AESTHETIC: Soft cream fill with wood-toned focus ring.
 * Border-less by default; focus adds a warm clay glow
 * that matches the "Nature Distilled" palette.
 */
const Input = forwardRef(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-11 w-full rounded-xl border border-sand bg-cream-100 px-4 py-2 text-sm text-charcoal placeholder:text-charcoal-lighter/60 transition-colors duration-200 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-400/20 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
