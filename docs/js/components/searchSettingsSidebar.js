import { t } from "../i18n/i18n.js";
import { PRIUS_MODELS } from "../config.js";

// Карт дээр харуулах мэдээлэл
export const INFO_OPTIONS = [
  { value: "models", key: "settings.models", checked: true },
  { value: "brand", key: "settings.brand", checked: true },
  { value: "stock", key: "settings.stock", checked: false },
];

// Хайлтын тохиргоо: Prius загвар, эрэмбэлэх, харуулах мэдээлэл
export function renderSearchSettings() {
  return `
    <p class="menu-label"><i class="fas fa-sliders"></i> ${t("settings.title")}</p>

    <div class="field">
      <label class="label is-small">${t("settings.model")}</label>
      <div class="select is-fullwidth is-small">
        <select id="modelSelect">
          <option value="">${t("settings.allModels")}</option>
          ${PRIUS_MODELS.map((m) => `<option value="${m.id}">${m.id} (${m.years})</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="field">
      <label class="label is-small">${t("settings.sort")}</label>
      <div class="select is-fullwidth is-small">
        <select id="sortSelect">
          <option value="default">${t("sort.default")}</option>
          <option value="priceAsc">${t("sort.priceAsc")}</option>
          <option value="priceDesc">${t("sort.priceDesc")}</option>
          <option value="name">${t("sort.name")}</option>
        </select>
      </div>
    </div>

    <div class="field mb-4">
      <label class="label is-small">${t("settings.show")}</label>
      ${INFO_OPTIONS.map(
        (o) => `
        <label class="checkbox is-block mb-1">
          <input type="checkbox" name="info" value="${o.value}" ${o.checked ? "checked" : ""} />
          ${t(o.key)}
        </label>`,
      ).join("")}
    </div>
  `;
}
