import config from "./data/config.js";

export const MOTION = typeof document !== "undefined" && document.documentElement.classList.contains("motion");
export const FINE = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const pad2 = (n) => (n < 10 ? "0" : "") + n;

export const CATEGORIES = {
  wordpress: "WordPress",
  "custom-themes": "Custom theme",
  integration: "Integration",
  automation: "Automation",
};

/* ---------- Google Drive links -> direct URLs ---------- */
function driveId(link) {
  if (!link) return "";
  link = String(link).trim();
  const m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
  if (m) return m[1];
  return /^[\w-]{20,}$/.test(link) ? link : "";
}

export function fileUrl(link) {
  const id = driveId(link);
  return id ? `https://drive.google.com/file/d/${id}/view` : link;
}

// Ordered list of URLs to try for an image key; the last is the local backup.
export function imageSources(key) {
  const link = (config.images || {})[key];
  const id = driveId(link);
  const list = [];
  if (id) list.push(`https://lh3.googleusercontent.com/d/${id}=w1600`, `https://drive.google.com/thumbnail?id=${id}&sz=w1600`);
  else if (link) list.push(link);
  list.push(`assets/img/${key}.jpg`);
  return list;
}

export const RESUME = fileUrl(config.resume || "assets/HimanshuSingh_WebDeveloper.pdf");
export const EMAIL = "himanshupharswan67@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/himanshu-singh-web-developer/";
