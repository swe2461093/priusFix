import { getProducts } from "../services/productService.js";
import { initProductData, buildCategoryGroups, bindSearchEvents, renderResults, resetSearchState, getSearchState } from "../fn/productSearchEvents.js";
import { renderSidebarPageLayout } from "../layouts/sidebarPageLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { bindSidebar, bindMenuListToggle } from "../fn/sidebarEvents.js";
import { renderSearchName } from "../components/searchNameSidebar.js";
import { renderSearchSettings } from "../components/searchSettingsSidebar.js";
import { renderCategoryList } from "../components/categoryListSidebar.js";
import { t, tr } from "../i18n/i18n.js";
import { loadImages } from "../services/imageService.js";
import { getTxt } from "../services/dataService.js";
import { bindImageButtons } from "../components/imageModal.js";

export async function renderPartsPage(query = {}) {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.loading")) });

  try {
    const [products, , txt] = await Promise.all([getProducts(), loadImages(), getTxt()]); // өгөгдөл + зураг + хэсгийн нэр
    initProductData(products);
    resetSearchState(query); // #/parts?cat=Тоормос&model=Prius 30 гэх мэт

    app.innerHTML = renderSidebarPageLayout({
      pageId: "parts",
      sidebarContent: `${renderSearchName()} ${renderSearchSettings()} ${renderCategoryList(buildCategoryGroups(products))}`,
      mainContent: `
        <h2 class="title is-4 app-title"><i class="fas fa-gears has-text-primary"></i> ${t("parts.title")}</h2>
        ${zoneTag(txt.zones[query.zone])}
        <div id="resultArea"></div>
      `,
    });

    bindSidebar();
    bindMenuListToggle();
    bindSearchEvents();
    syncControls();
    renderResults();
    bindImageButtons(document.getElementById("resultArea"));
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.error"), "danger") });
    console.error(error);
  }
}

// URL-ээр ирсэн шүүлтийн утгыг input, select дээр харуулна.
function syncControls() {
  const s = getSearchState();
  document.getElementById("searchTxt").value = s.text;
  document.getElementById("modelSelect").value = s.model;
  document.querySelectorAll(".app-cat-link").forEach((l) => {
    const active = l.dataset.category === s.category;
    l.classList.toggle("is-active", active);
    if (active && s.category) l.closest("ul.app-sublist")?.closest("li")?.classList.add("is-open");
  });
}

// Нүүр хуудасны машины зурагнаас ирсэн бол аль хэсгээр шүүснийг харуулна.
function zoneTag(zone) {
  if (!zone) return "";
  return `<div class="tags has-addons mb-3">
    <span class="tag is-medium is-primary"><i class="fas ${zone.icon} mr-2"></i>${tr(zone)}</span>
    <a class="tag is-medium is-delete" href="#/parts" title="${t("info.clear")}"></a>
  </div>`;
}
