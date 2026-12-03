import { formatPrice, escapeHtml } from "../fn/format.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { CATEGORY_ICONS } from "../config.js";
import { t } from "../i18n/i18n.js";

// Хайлтын үр дүнг карт хэлбэрээр харуулна. info = ["models", "brand", "stock"]
export function renderProductCards(items, info = []) {
  if (!items.length) {
    return renderNotification(t("search.noMatch"), "warning");
  }

  return `
    <p class="mb-3 has-text-grey">${t("search.found", { n: items.length })}</p>
    <div class="columns is-multiline">
      ${items.map((p) => renderCard(p, info)).join("")}
    </div>
  `;
}

function renderCard(p, info) {
  const discount = p.old_price ? Math.round((1 - p.price / p.old_price) * 100) : 0;

  return `
    <div class="column is-6-tablet is-4-desktop is-3-widescreen">
      <div class="card app-product-card">
        <div class="card-image app-product-thumb">
          <span class="app-thumb-icon"><i class="fas ${CATEGORY_ICONS[p.category] || "fa-box"}"></i></span>
          ${discount ? `<span class="tag is-danger app-discount">-${discount}%</span>` : ""}
        </div>
        <div class="card-content">
          <p class="is-size-7 has-text-grey">${p.code} · ${escapeHtml(p.category)}</p>
          <p class="title is-6 mb-2">${escapeHtml(p.name)}</p>

          ${info.includes("models") ? `<div class="tags mb-2">${p.models.map((m) => `<span class="tag is-link is-light">${escapeHtml(m)}</span>`).join("")}</div>` : ""}
          ${info.includes("brand") ? `<p class="is-size-7"><i class="fas fa-certificate has-text-primary"></i> ${escapeHtml(p.brand)} · ${escapeHtml(p.warranty)}</p>` : ""}
          ${info.includes("stock") ? `<p class="is-size-7">${stockLabel(p.stock)}</p>` : ""}

          <p class="app-price mt-2">
            ${formatPrice(p.price)}
            ${p.old_price ? `<del class="has-text-grey is-size-7">${formatPrice(p.old_price)}</del>` : ""}
          </p>
        </div>
      </div>
    </div>
  `;
}

function stockLabel(stock) {
  if (stock === 0) return `<span class="has-text-warning-dark"><i class="fas fa-clock"></i> ${t("stock.order")}</span>`;
  if (stock < 5) return `<span class="has-text-danger"><i class="fas fa-box"></i> ${t("stock.low", { n: stock })}</span>`;
  return `<span class="has-text-success"><i class="fas fa-check"></i> ${t("stock.in", { n: stock })}</span>`;
}
