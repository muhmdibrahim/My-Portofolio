// In production the React build and the Django API are served by the same
// Vercel project, so a relative URL works. `npm run dev` proxies /api to the
// local Django server (see vite.config.js).
const API_BASE = import.meta.env.VITE_API_BASE ?? "";

export async function fetchSite() {
  const response = await fetch(`${API_BASE}/api/site/`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`The content API responded with ${response.status}`);
  }

  return response.json();
}
