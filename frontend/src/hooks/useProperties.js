import { useState, useEffect } from "react";
import {
  getProperties,
  getFeaturedProperties,
  getPropertyBySlug,
} from "@/lib/api";
import fallbackProjects from "@/data/projects";

/**
 * useProperties — fetches & filters properties from the API.
 * Falls back to static data when the backend is unreachable.
 */
export function useProperties(params = {}) {
  const [data, setData] = useState({
    properties: [],
    totalPages: 0,
    totalResults: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getProperties(params)
      .then((res) => {
        if (!cancelled) setData(res.data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err);
          // Graceful fallback → static data
          setData({
            properties: fallbackProjects,
            totalPages: 1,
            totalResults: fallbackProjects.length,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return { ...data, loading, error };
}

/**
 * useFeaturedProperties — for the Bento grid on the homepage.
 */
export function useFeaturedProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProperties()
      .then((res) => setProperties(res.data))
      .catch(() => setProperties(fallbackProjects.filter((p) => p.featured)))
      .finally(() => setLoading(false));
  }, []);

  return { properties, loading };
}

/**
 * useProject — single project by slug for the detail page.
 */
export function useProject(slug) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);

    getPropertyBySlug(slug)
      .then((res) => setProject(res.data))
      .catch(() => {
        const fallback = fallbackProjects.find((p) => p.slug === slug);
        setProject(fallback || null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { project, loading };
}
