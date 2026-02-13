import { Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "@/components/ErrorBoundary";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomePage from "@/pages/HomePage";
import ProjectPage from "@/pages/ProjectPage";
import PropertiesPage from "@/pages/PropertiesPage";
import { Home } from "lucide-react";

/**
 * App Shell
 * ═════════
 * HelmetProvider — per-page <head> management (SEO)
 * ErrorBoundary  — graceful crash recovery
 * AnimatePresence — smooth page transitions
 */
export default function App() {
  const location = useLocation();

  return (
    <HelmetProvider>
      <ErrorBoundary>
        <div className="flex min-h-screen flex-col bg-cream">
          <Navbar />
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/properties" element={<PropertiesPage />} />
                <Route path="/project/:slug" element={<ProjectPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

/** 404 — Not Found page (on-brand) */
function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center"
    >
      <p className="mb-4 font-serif text-display-2xl font-bold text-gold/30">
        404
      </p>
      <h1 className="mb-2 font-serif text-heading-xl text-charcoal">
        Page Not Found
      </h1>
      <p className="mb-8 max-w-md text-charcoal-lighter">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-cream-50 transition-colors duration-300 hover:bg-gold-600"
      >
        <Home className="h-4 w-4" />
        Back to Home
      </Link>
    </motion.div>
  );
}
