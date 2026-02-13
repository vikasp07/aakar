import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Home, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * SmartSearchBar — Glassmorphic Floating Search
 * ──────────────────────────────────────────────
 * AESTHETIC RATIONALE:
 * • Glassmorphism (backdrop-blur + translucent white) creates the
 *   illusion of a floating panel — 2026's signature UI pattern.
 * • Segmented layout (Location → Type → BHK → Search) mirrors the
 *   mental model of how buyers filter properties.
 * • Clay-orange search CTA draws the eye on the frosted surface.
 */
const locations = ["Navi Mumbai", "Nashik", "Indore"];
const types = ["Apartment", "Villa", "Penthouse", "Plot", "Commercial"];
const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5 BHK"];

export default function SmartSearchBar() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [bhk, setBhk] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type) params.set("type", type.toLowerCase());
    if (bhk) params.set("bhk", bhk.replace(/\D/g, ""));
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="glass rounded-3xl p-2 shadow-glass sm:p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        {/* Location */}
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white/50 px-4 py-3 transition focus-within:ring-2 focus-within:ring-clay-400/30">
          <MapPin className="h-4 w-4 flex-shrink-0 text-clay-600" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-charcoal-lighter/60"
          >
            <option value="">All Locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>

        {/* Divider — visible on desktop */}
        <div className="hidden h-8 w-px bg-sand sm:block" />

        {/* Property Type */}
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white/50 px-4 py-3 transition focus-within:ring-2 focus-within:ring-clay-400/30">
          <Home className="h-4 w-4 flex-shrink-0 text-clay-600" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-transparent text-sm text-charcoal outline-none"
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden h-8 w-px bg-sand sm:block" />

        {/* BHK */}
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white/50 px-4 py-3 transition focus-within:ring-2 focus-within:ring-clay-400/30">
          <SlidersHorizontal className="h-4 w-4 flex-shrink-0 text-clay-600" />
          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="w-full bg-transparent text-sm text-charcoal outline-none"
          >
            <option value="">Any BHK</option>
            {bhkOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Search CTA */}
        <Button
          onClick={handleSearch}
          size="lg"
          className="rounded-2xl sm:px-8"
        >
          <Search className="h-4 w-4" />
          <span className="sm:inline">Search</span>
        </Button>
      </div>
    </div>
  );
}
