import { getImagesByCode } from "../services/imageService.js";
import { formatPrice, escapeHtml } from "../fn/format.js";
import { t, tr } from "../i18n/i18n.js";

// Засварын нэг үйлчилгээний карт: бодит зураг, үнэ, хугацаа, "Цаг авах" товч
export function renderServiceCard(s) {
  const img = getImagesByCode(s.image)[0];
  return `
    <div class="card app-service-card">
      <div class="card-image">
        <figure class="image is-4by3">
          ${img ? `<img src="./${img}" alt="${escapeHtml(tr(s.name))}" loading="lazy">` : ""}
        </figure>
        <span class="app-service-icon"><i class="fas ${s.icon}"></i></span>
      </div>
      <div class="card-content">
        <p class="is-size-7 has-text-grey">${s.id}</p>
        <p class="title is-6 mb-2">${escapeHtml(tr(s.name))}</p>
        <p class="is-size-7 mb-2">${escapeHtml(tr(s.desc))}</p>
        <div class="tags mb-2">
          ${s.tags.map((tag) => `<span class="tag is-info is-light">${escapeHtml(tr(tag))}</span>`).join("")}
          <span class="tag is-light"><i class="far fa-clock mr-1"></i>${t("services.minutes", { n: s.duration })}</span>
        </div>
        <p class="app-service-price">${t("services.from")} <b>${formatPrice(s.price)}</b></p>
      </div>
      <footer class="card-footer">
        <a class="card-footer-item has-text-weight-bold" data-book="${s.id}">
          <span class="icon"><i class="fas fa-calendar-plus"></i></span><span>${t("services.book")}</span>
        </a>
      </footer>
    </div>
  `;
}
