import { t } from "../i18n/i18n.js";

// Сэлбэгийн нэр, кодоор хайх хэсэг
export function renderSearchName() {
  return `
    <p class="menu-label"><i class="fas fa-magnifying-glass"></i> ${t("search.byName")}</p>
    <div class="field">
      <p class="control has-icons-left">
        <input id="searchTxt" class="input" type="text" placeholder="${t("search.placeholder")}" />
        <span class="icon is-left"><i class="fas fa-car-side"></i></span>
      </p>
    </div>
    <button id="searchBtn" class="button is-primary is-fullwidth mb-4">
      <span class="icon"><i class="fas fa-magnifying-glass"></i></span>
      <span>${t("search.button")}</span>
    </button>
  `;
}
