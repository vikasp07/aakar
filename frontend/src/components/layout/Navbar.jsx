import { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import companyLogo from "@/assets/company_logo.png";

/**
 * Smart Navbar — Aakar Group
 * ═══════════════════════════════════════════
 *
 * BEHAVIOUR:
 * • Transparent on hero (top of page)
 * • Glassmorphic frosted-glass after 50px scroll
 * • HIDES on scroll-down (user is reading content)
 * • REVEALS on scroll-up  (user wants navigation)
 * • Always visible when mobile menu is open
 * • Hash links (About, Contact) navigate to HomePage and
 *   smooth-scroll to the target section — works from any page.
 *
 * COLOR MANDATE:
 *   ✗ NO border-white/20 — uses cream-200/30
 *   ✓ Active link uses gold (#C5A059)
 *   ✓ Hover uses gold, not clay-600
 */

const navLinks = [
  { label: "Home", path: "/", hash: null },
  { label: "Projects", path: "/properties", hash: null },
  { label: "About", path: "/", hash: "#about" },
  { label: "Contact", path: "/", hash: "#contact" },
];

const SCROLL_THRESHOLD = 50;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  /**
   * Handle hash-based navigation (About, Contact).
   * If already on "/", smooth-scroll immediately.
   * If on another page, navigate to "/#hash" — HomePage handles scroll.
   */
  const handleHashClick = useCallback(
    (e, link) => {
      if (!link.hash) return; // regular link — let <Link> handle it
      e.preventDefault();
      setMobileOpen(false);

      if (location.pathname === "/") {
        // Already on home — just scroll
        const id = link.hash.replace("#", "");
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        // Navigate to home with hash — HomePage useEffect will scroll
        navigate("/" + link.hash);
      }
    },
    [location.pathname, navigate],
  );

  /* ── Smart hide/reveal logic ─────────────────────── */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    setScrolled(latest > SCROLL_THRESHOLD);

    // Don't hide when mobile menu is open
    if (mobileOpen) return;

    if (latest > previous && latest > 150) {
      setHidden(true); // scrolling DOWN — hide
    } else {
      setHidden(false); // scrolling UP — reveal
    }
  });

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location]);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "glass border-b border-cream-200/30 shadow-glass-sm"
          : "bg-transparent",
      )}
    >
      <nav className="section-container flex h-20 items-center justify-between">
        {/* ── Logo ─────────────────────────────────────── */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={companyLogo}
            alt="Aakar Group"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* ── Desktop Navigation ────────────────────────── */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = link.hash
              ? location.pathname === "/" && location.hash === link.hash
              : location.pathname === link.path && !location.hash;
            return (
              <li key={link.label}>
                <Link
                  to={link.hash ? link.path + link.hash : link.path}
                  onClick={(e) => link.hash && handleHashClick(e, link)}
                  className={cn(
                    "relative text-sm font-medium transition-colors duration-200 hover:text-gold",
                    isActive ? "text-gold" : "text-charcoal-light",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-gold"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── CTA + Mobile Toggle ───────────────────────── */}
        <div className="flex items-center gap-3">
          <Button variant="default" size="sm" className="hidden sm:inline-flex">
            <Phone className="h-4 w-4" />
            <span>Schedule Visit</span>
          </Button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl p-2 text-charcoal transition hover:bg-cream-300/50 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ─────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden border-t border-cream-200/30 md:hidden"
          >
            <ul className="section-container flex flex-col gap-4 py-6">
              {navLinks.map((link) => {
                const isActive = link.hash
                  ? location.pathname === "/" && location.hash === link.hash
                  : location.pathname === link.path && !location.hash;
                return (
                  <li key={link.label}>
                    <Link
                      to={link.hash ? link.path + link.hash : link.path}
                      onClick={(e) => link.hash && handleHashClick(e, link)}
                      className={cn(
                        "block text-base font-medium transition hover:text-gold",
                        isActive ? "text-gold" : "text-charcoal",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Button variant="default" size="md" className="w-full">
                  <Phone className="h-4 w-4" />
                  Schedule Visit
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
