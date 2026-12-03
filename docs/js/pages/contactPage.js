import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";

export function renderContactPage() {
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    id: "contact",
    title: t("contact.title"),
    icon: "fa-address-card",
    content: `<p>${t("contact.text")}</p>`,
  });
}
