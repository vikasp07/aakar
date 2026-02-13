import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import companyLogo from "@/assets/company_logo.png";

/**
 * Footer — Aakar Group
 * ─────────────────────
 * AESTHETIC: Slate-900 background creates a grounding "base" for
 * the page — like the foundation of a building. Cream text on
 * dark slate keeps the nature-luxury contrast alive.
 */
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-cream-200">
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* ── Brand Column ──────────────────────────── */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={companyLogo}
                alt="Aakar Group"
                className="h-14 w-auto brightness-0 invert object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Nature Distilled, Modern Luxury. Crafting landmark residences
              across Navi Mumbai, Nashik &amp; Indore since 2010.
            </p>
            <div className="flex gap-3 pt-2">
              {[Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition hover:bg-gold hover:text-cream-50"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ───────────────────────────── */}
          <div>
            <h4 className="mb-4 font-serif text-lg font-semibold text-cream-50">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Projects", to: "/properties" },
                { label: "About Us", to: "/#about" },
                { label: "Contact", to: "/#contact" },
                { label: "Careers", to: "#" },
                { label: "RERA Info", to: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 transition hover:text-gold-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Locations ─────────────────────────────── */}
          <div>
            <h4 className="mb-4 font-serif text-lg font-semibold text-cream-50">
              Our Locations
            </h4>
            <ul className="space-y-3">
              {[
                "Kharghar, Navi Mumbai",
                "Gangapur, Nashik",
                "Super Corridor, Indore",
              ].map((loc) => (
                <li
                  key={loc}
                  className="flex items-start gap-2 text-sm text-slate-400"
                >
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-300" />
                  {loc}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ───────────────────────────────── */}
          <div>
            <h4 className="mb-4 font-serif text-lg font-semibold text-cream-50">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="h-4 w-4 text-gold-300" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-gold-300" />
                hello@aakargroup.in
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ──────────────────────────────── */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Aakar Group. All rights reserved.
          </p>
          <div className="mt-2 flex gap-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
