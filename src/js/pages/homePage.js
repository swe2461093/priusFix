import { SHOWCASE } from "../data/showcase.js";
import { renderPhotoGrid } from "../components/photoGrid.js";
import { renderSplitPageLayout } from "../layouts/splitPageLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderPriusMap, renderZoneLegend } from "../components/priusMap.js";
import { openInfoModal } from "../components/infoModal.js";
import { getTxt } from "../services/dataService.js";
import { getProducts } from "../services/productService.js";
import { loadImages } from "../services/imageService.js";
import { t, tr, getCurrentLanguage } from "../i18n/i18n.js";

// Нүүр (Тойм) хуудас: зүүн талд танилцуулга, баруун талд Prius-ийн интерактив зураг
export async function renderHomePage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.loading")) });

  try {
    const [txt, products] = await Promise.all([getTxt(), getProducts(), loadImages()]);
    const counts = products.reduce((c, p) => ({ ...c, [p.zone]: (c[p.zone] || 0) + 1 }), {});

    // "\n\n"-ээр хуваагдсан текстийг догол мөр болгоно.
    const paragraphs = tr(txt.overview)
      .split("\n\n")
      .map((para) => `<p class="mb-3">${para}</p>`)
      .join("");

    app.innerHTML =
      renderSplitPageLayout({
        id: "home",
        left: `
          <h2 class="title is-3 app-title"><i class="fas fa-car-side has-text-primary"></i> ${t("home.title")}</h2>
          <div class="content app-overview">${paragraphs}</div>
          <div class="app-stats">
            <div><b>${products.length}</b><span>${t("home.statParts")}</span></div>
            <div><b>5</b><span>${t("home.statModels")}</span></div>
            <div><b>${Object.keys(counts).length}</b><span>${t("home.statZones")}</span></div>
          </div>
        `,
        right: `
          <div class="box app-map-box">
            <p class="has-text-centered has-text-grey mb-2"><i class="fas fa-hand-pointer"></i> ${t("home.mapHint")}</p>
            <div id="priusMap"></div>
            ${renderZoneLegend(txt.zones, counts)}
          </div>
        `,
      }) +
      renderPageLayout({
        title: t("home.featured"),
        icon: "fa-star",
        content: renderPhotoGrid(SHOWCASE.home, getCurrentLanguage()),
      });

    const select = (zoneId) => openInfoModal({ zoneId, zone: txt.zones[zoneId], products });
    await renderPriusMap(document.getElementById("priusMap"), { zones: txt.zones, counts, onSelect: select });
    document.querySelectorAll("[data-zone-btn]").forEach((b) => b.addEventListener("click", () => select(b.dataset.zoneBtn)));
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.error"), "danger") });
    console.error(error);
  }
}
