import { t, toggleLanguage } from "../i18n/i18n.js";
import { cartCount } from "../services/cartService.js";

// Цэсийн холбоосууд: hash, дүрс, орчуулгын түлхүүр
const NAV_LINKS = [
  { href: "#/home", icon: "fa-house", key: "nav.home" },
  { href: "#/parts", icon: "fa-gears", key: "nav.parts" },
  { href: "#/cart", icon: "fa-cart-shopping", key: "nav.cart" },
  { href: "#/services", icon: "fa-screwdriver-wrench", key: "nav.services" },
  { href: "#/contact", icon: "fa-address-card", key: "nav.contact" },
];

export function renderNavbar() {
  const root = document.getElementById("topNavbar");
  if (!root) return;

  root.innerHTML = `
    <nav class="navbar app-navbar" role="navigation" aria-label="main navigation">
      <div class="container">
        <div class="navbar-brand">
          <a class="navbar-item app-brand" href="#/home">
            <span class="app-logo"><i class="fas fa-car-side"></i><i class="fas fa-leaf app-logo-leaf"></i></span>
            <span class="app-brand-text">Prius<b>Fix</b></span>
          </a>
          <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false" data-target="appNavMenu">
            <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
          </a>
        </div>

        <div id="appNavMenu" class="navbar-menu">
          <div class="navbar-end">
            ${NAV_LINKS.map(
              (link) => `
              <a class="navbar-item app-nav-link" href="${link.href}">
                <span class="icon"><i class="fas ${link.icon}"></i></span>
                <span>${t(link.key)}</span>
                ${link.href === "#/cart" ? `<span class="tag is-rounded is-danger app-cart-badge" id="cartBadge">${cartCount()}</span>` : ""}
              </a>`,
            ).join("")}
            <div class="navbar-item">
              <button id="langToggle" class="button is-small is-rounded app-lang-btn" title="Хэл солих / Change language">
                <span class="icon"><i class="fas fa-globe"></i></span>
                <span>${t("nav.lang")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `;

  bindNavbarEvents(root);
  highlightActiveLink();
}

window.addEventListener("hashchange", highlightActiveLink);

// Сагс өөрчлөгдөхөд цэсний тоог шинэчилнэ.
window.addEventListener("cart-change", (e) => {
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = e.detail;
});

// Гар утсан дээр burger товч дарахад цэс нээгдэнэ/хаагдана.
function bindNavbarEvents(root) {
  const burger = root.querySelector(".navbar-burger");
  const menu = root.querySelector("#appNavMenu");

  burger.addEventListener("click", () => {
    burger.classList.toggle("is-active");
    menu.classList.toggle("is-active");
  });

  // Цэсээс сонгоход гар утсан дээр цэсийг хаана.
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("is-active");
      menu.classList.remove("is-active");
    }),
  );

  // Хэл солиход navbar болон одоогийн хуудсыг дахин зурна.
  root.querySelector("#langToggle").addEventListener("click", () => {
    toggleLanguage();
    renderNavbar();
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
}

// Одоогийн хуудасны холбоосыг тодруулна.
function highlightActiveLink() {
  const current = (window.location.hash || "#/home").split("?")[0];
  document.querySelectorAll(".app-nav-link").forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("href") === current);
  });
}
