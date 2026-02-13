import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "@/components/home/HeroSection";
import BentoGrid from "@/components/home/BentoGrid";
import AboutSection from "@/components/home/AboutSection";
import LocationShowcase from "@/components/home/LocationShowcase";
import ConstructionTimeline from "@/components/home/ConstructionTimeline";
import ContactSection from "@/components/home/ContactSection";
import LeadCaptureForm from "@/components/home/LeadCaptureForm";

/**
 * HomePage — Aakar Group
 * ──────────────────────
 * STRUCTURE:
 * 1. Hero (video + search bar)        ← first impression, cinematic
 * 2. Bento Grid (signature projects)  ← curated showcase
 * 3. About Section                    ← company story + stats
 * 4. Location Showcase (3 cities)     ← geographic reach
 * 5. Construction Timeline            ← trust / transparency
 * 6. Contact Section                  ← contact form + info
 * 7. Lead Capture Form                ← conversion
 *
 * Hash scroll: if URL has #about or #contact, smooth-scroll after mount.
 */
export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      // Small delay so the DOM is painted after route transition
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [hash]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <BentoGrid />
      <AboutSection />
      <LocationShowcase />
      <ConstructionTimeline />
      <ContactSection />
      <LeadCaptureForm />
    </motion.div>
  );
}
