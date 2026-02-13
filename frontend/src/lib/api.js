import axios from "axios";

/**
 * API Client — Aakar Group
 * ────────────────────────
 * Centralized Axios instance. In dev the Vite proxy forwards
 * /api → localhost:5000; in production, set VITE_API_URL.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

/* ── Properties ──────────────────────────────────────────── */
export const getProperties = (params) => api.get("/properties", { params });
export const getFeaturedProperties = () => api.get("/properties/featured");
export const getLocationStats = () => api.get("/properties/locations");
export const getPropertyBySlug = (slug) => api.get(`/properties/${slug}`);

/* ── Leads ───────────────────────────────────────────────── */
export const submitLead = (data) => api.post("/leads", data);

export default api;
