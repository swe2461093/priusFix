import { SHOWCASE } from "../data/showcase.js";
import { renderPhotoGrid } from "../components/photoGrid.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { t, getCurrentLanguage } from "../i18n/i18n.js";

export function renderServicesPage() {
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    id: "services",
    title: t("services.title"),
    icon: "fa-screwdriver-wrench",
    content: `<p>${t("services.text")}</p>${renderPhotoGrid(SHOWCASE.services, getCurrentLanguage())}`,
  });
}
