import { t } from "../i18n/i18n.js";
import { cartCount } from "../services/cartService.js";
import { getBookings } from "../services/bookingService.js";

// Бүх хуудасны доод хэсэг (номын 2.13-ийн footer компонент)
export function renderFooter() {
  const root = document.getElementById("appFooter");
  if (!root) return;
  const year = new Date().getFullYear();

  root.innerHTML = `
    <footer class="footer app-footer">
      <div class="container">
        <div class="columns">
          <div class="column is-4">
            <p class="app-brand-text is-size-4">Prius<b>Fix</b></p>
            <p class="mt-2">${t("footer.about")}</p>
          </div>
          <div class="column is-3">
            <p class="app-footer-title">${t("footer.links")}</p>
            <ul>
              <li><a href="#/parts">${t("nav.parts")}</a></li>
              <li><a href="#/cart">${t("nav.cart")} (${cartCount()})</a></li>
              <li><a href="#/services">${t("nav.services")} (${getBookings().length})</a></li>
              <li><a href="#/contact">${t("nav.contact")}</a></li>
            </ul>
          </div>
          <div class="column is-3">
            <p class="app-footer-title">${t("footer.pay")}</p>
            <div class="tags">
              <span class="tag">QPay</span><span class="tag">SocialPay</span><span class="tag">Visa</span><span class="tag">Mastercard</span><span class="tag">${t("footer.transfer")}</span>
            </div>
            <p class="is-size-7"><i class="fas fa-flask"></i> ${t("footer.test")}</p>
          </div>
          <div class="column is-2">
            <p class="app-footer-title">${t("footer.follow")}</p>
            <p class="app-footer-social">
              <a href="#/contact" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
              <a href="#/contact" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="https://github.com/swe2461093/priusFix" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
            </p>
          </div>
        </div>
        <hr />
        <p class="is-size-7">© ${year} PriusFix · ${t("footer.student")} · ${t("footer.photos")}</p>
      </div>
    </footer>
  `;
}
