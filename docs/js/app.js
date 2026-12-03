import { initRouter } from "./router.js";
import { routes } from "./routes.js";
import { renderNavbar } from "./components/navbar.js";
import { getCurrentLanguage, setLanguage } from "./i18n/i18n.js";

setLanguage(getCurrentLanguage());
renderNavbar();
initRouter(routes);