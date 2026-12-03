import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { CATEGORY_ICONS } from "../config.js";

// groups = { "Сэлбэг": { label: "Parts", cats: { "Тоормос": { label: "Brakes", count: 6 } } }, ... }
export function renderCategoryList(groups) {
  return `
    <p class="menu-label"><i class="fas fa-layer-group"></i> ${t("search.byCategory")}</p>
    <ul class="menu-list app-category-list">
      <li>
        <a class="app-cat-link is-active" data-category="">
          <span class="icon"><i class="fas fa-border-all"></i></span> ${t("search.all")}
        </a>
      </li>
      ${Object.entries(groups)
        .map(
          ([, section]) => `
        <li>
          <a class="app-toggle-sublist">
            <span>${escapeHtml(section.label)}</span>
            <span class="icon is-small app-arrow"><i class="fas fa-chevron-down"></i></span>
          </a>
          <ul class="app-sublist">
            ${Object.entries(section.cats)
              .map(
                ([cat, info]) => `
              <li>
                <a class="app-cat-link app-sublist-item" data-category="${escapeHtml(cat)}">
                  <span class="icon"><i class="fas ${CATEGORY_ICONS[cat] || "fa-box"}"></i></span>
                  <span>${escapeHtml(info.label)}</span>
                  <span class="tag is-rounded is-light ml-auto">${info.count}</span>
                </a>
              </li>`,
              )
              .join("")}
          </ul>
        </li>`,
        )
        .join("")}
    </ul>
  `;
}
