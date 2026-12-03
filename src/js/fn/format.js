import { CONFIG } from "../config.js";

// 1450000 -> "1,450,000₮"
export function formatPrice(value) {
  return `${Number(value || 0).toLocaleString("en-US")}${CONFIG.currency}`;
}

// HTML-д аюулгүй оруулахын тулд тусгай тэмдэгтүүдийг солино.
export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}