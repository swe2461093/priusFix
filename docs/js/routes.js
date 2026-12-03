import { renderHomePage } from "./pages/homePage.js";
import { renderPartsPage } from "./pages/partsPage.js";
import { renderCartPage } from "./pages/cartPage.js";
import { renderServicesPage } from "./pages/servicesPage.js";
import { renderContactPage } from "./pages/contactPage.js";
import { renderNotFoundPage } from "./pages/notFoundPage.js";

// hash -> хуудас рендерлэх функц
export const routes = {
  "#/home": renderHomePage,
  "#/parts": renderPartsPage,
  "#/cart": renderCartPage,
  "#/services": renderServicesPage,
  "#/contact": renderContactPage,
  "#/404": renderNotFoundPage,
};