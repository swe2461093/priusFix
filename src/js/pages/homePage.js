import { SHOWCASE } from "../data/showcase.js";
import { renderPhotoGrid } from "../components/photoGrid.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { t, getCurrentLanguage } from "../i18n/i18n.js";

export function renderHomePage() {
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    id: "home",
    title: t("home.title"),
    icon: "fa-house",
    content: `<p>${t("home.text")}</p>${renderPhotoGrid(SHOWCASE.home, getCurrentLanguage())}`,
  });
}
