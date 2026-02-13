import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SmartSearchBar from "./SmartSearchBar";

/**
 * HeroSection — Cinematic Entrance
 * ═══════════════════════════════════
 *
 * DESIGN PHILOSOPHY:
 * This is the "lobby of a 5-star hotel" — the first 3 seconds
 * determine if the user stays. We use:
 *
 * • SCROLL-LINKED PARALLAX — video moves at 0.6× scroll speed,
 *   text at 0.4×, creating cinematic depth (Damac Hills technique)
 * • STAGGERED REVEALS — content unfolds gracefully frame-by-frame
 * • WARM GRADIENTS — bottom blends into cream (#F5F2ED), NOT white
 * • GLASSMORPHIC SEARCH — cream-tinted glass, not cold blue
 *
 * COLOR MANDATE:
 *   ✗ NO pure white (#FFF) text — uses cream-50 (#FAF8F5)
 *   ✗ NO pure black overlay — uses charcoal (#1A1C1E)
 *   ✓ Gold gradient (#C5A059) for "Nature Inspires" heading
 */
export default function HeroSection() {
  const heroRef = useRef(null);

  /* Scroll-linked parallax transforms */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  /* Video moves slower than page (parallax depth) */
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  /* Text moves in opposite rhythm for parallax contrast */
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* ── Parallax Video Background ─────────────────────
       *  Video scales + translates on scroll for cinematic depth.
       *  120% height allows upward travel without revealing edges. */}
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 h-[120%] w-full"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-city-5765/1080p.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* ── Gradient Overlays ─────────────────────────────
       *  Three-layer system:
       *  1. Top: deep charcoal vignette for text contrast
       *  2. Middle: subtle warmth
       *  3. Bottom: smooth blend into cream (#F5F2ED) canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream via-cream/80 to-transparent" />

      {/* ── Hero Content (parallax text layer) ────────── */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 section-container text-center"
      >
        <div className="mx-auto max-w-4xl">
          {/* Overline — brand descriptor with staggered entrance */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-gold-200"
          >
            Nature Distilled · Modern Luxury
          </motion.p>

          {/* Main Heading — serif display for editorial authority
           *  Playfair Display at display-xl creates the "magazine
           *  cover" moment that defines premium real estate. */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="font-serif text-display-lg text-cream-50 md:text-display-xl"
          >
            Live Where
            <br />
            <span className="text-gradient-gold">Nature Inspires</span>
          </motion.h1>

          {/* Sub-heading — sans-serif contrast for readability */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-cream-300/80"
          >
            Premium residences across Navi Mumbai, Nashik &amp; Indore. Crafted
            for those who see home as a sanctuary.
          </motion.p>
        </div>

        {/* ── Glassmorphic Smart Search Bar ────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <SmartSearchBar />
        </motion.div>
      </motion.div>

      {/* ── Scroll Indicator — animated chevron ───────── */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-cream-50/50" />
      </motion.div>
    </section>
  );
}
