import { SHOWCASE } from "../data/showcase.js";
import { renderCartTable } from "../components/photoGrid.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { t, getCurrentLanguage } from "../i18n/i18n.js";

export function renderCartPage() {
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    id: "cart",
    title: t("cart.title"),
    icon: "fa-cart-shopping",
    content: `<p>${t("cart.text")}</p>${renderCartTable(SHOWCASE.cart, getCurrentLanguage())}`,
  });
}
