// Backend base URL, always ending in /api (works whether VITE_API_URL includes /api or not)
const raw = (import.meta.env.VITE_API_URL || "http://localhost:5001/api")
  .trim()
  .replace(/\/+$/, "");

export const API_BASE_URL = raw.endsWith("/api") ? raw : `${raw}/api`;
