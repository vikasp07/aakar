import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button — Aakar Design System
 * ─────────────────────────────
 * AESTHETIC: Clay-toned primary CTA for warmth; ghost variant for
 * minimal UI; outline for secondary actions. Rounded-2xl follows
 * the soft, organic design language.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-clay-600 text-white shadow-md hover:bg-clay-700 hover:shadow-lg active:scale-[0.98]",
        secondary: "bg-slate-800 text-white hover:bg-slate-900",
        outline:
          "border-2 border-wood-500 text-wood-500 hover:bg-wood-50 hover:text-wood-700",
        ghost: "text-charcoal hover:bg-cream-300/50",
        glass: "glass text-charcoal shadow-glass-sm hover:shadow-glass",
        gold: "bg-gradient-to-r from-gold-dark via-gold to-gold-light text-white shadow-lg hover:shadow-xl",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

const Button = forwardRef(({ className, variant, size, ...props }, ref) => (
  <button
    className={cn(buttonVariants({ variant, size, className }))}
    ref={ref}
    {...props}
  />
));
Button.displayName = "Button";

export { Button, buttonVariants };
