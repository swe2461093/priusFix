import { getCarSvg } from "../services/dataService.js";
import { tr } from "../i18n/i18n.js";

// Prius-ийн SVG зургийг контейнерт оруулж, хэсэг бүрт нэр (tooltip), click, гараар сонгох боломж нэмнэ.
// zones = txt.json-ийн "zones", counts = { engine: 11, ... }, onSelect(zoneId)
export async function renderPriusMap(container, { zones, counts, onSelect }) {
  container.innerHTML = await getCarSvg();
  const svg = container.querySelector("svg");
  svg.classList.add("app-prius-svg");

  svg.querySelectorAll(".app-zone").forEach((zoneEl) => {
    const id = zoneEl.dataset.zone;
    const label = `${tr(zones[id])} · ${counts[id] || 0}`;
    zoneEl.querySelector("title").textContent = label;
    zoneEl.setAttribute("tabindex", "0");
    zoneEl.setAttribute("role", "button");
    zoneEl.setAttribute("aria-label", label);

    // SVG элемент дээр .click() байхгүй тул addEventListener ашиглана.
    zoneEl.addEventListener("click", () => onSelect(id));
    zoneEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(id);
      }
    });
  });
}

// Зургийн доорх өнгөний тайлбар (legend) – мөн товч болж ажиллана.
export function renderZoneLegend(zones, counts) {
  return `
    <div class="buttons are-small is-centered mt-3 app-zone-legend">
      ${Object.entries(zones)
        .map(
          ([id, z]) => `
        <button class="button is-light" data-zone-btn="${id}">
          <span class="icon"><i class="fas ${z.icon}"></i></span>
          <span>${tr(z)}</span>
          <span class="tag is-rounded is-primary is-light ml-1">${counts[id] || 0}</span>
        </button>`,
        )
        .join("")}
    </div>
  `;
}
