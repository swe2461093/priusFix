import { initRouter } from "./router.js";
import { routes } from "./routes.js";
import { renderNavbar } from "./components/navbar.js";
import { getCurrentLanguage, setLanguage, t } from "./i18n/i18n.js";
import { addToCart } from "./services/cartService.js";
import { showToast } from "./components/toast.js";
import { renderFooter } from "./components/footer.js";

setLanguage(getCurrentLanguage());
renderNavbar();
renderFooter();
initRouter(routes);

// Хэл солих, хуудас шилжих, сагс өөрчлөгдөхөд footer-ийг дахин зурна
window.addEventListener("hashchange", renderFooter);
window.addEventListener("cart-change", renderFooter);

// Аль ч хуудсан дээрх "Сагсанд нэмэх" товч (data-add-cart) - нэг дор сонсоно.
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add-cart]");
  if (!btn) return;
  addToCart(btn.dataset.addCart);
  showToast(`<i class="fas fa-cart-plus"></i> ${t("cart.added")} <a href="#/cart">${t("cart.open")}</a>`);
});