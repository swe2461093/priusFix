import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { getServices, getImageCredits } from "../services/dataService.js";
import { escapeHtml } from "../fn/format.js";
import { t } from "../i18n/i18n.js";

const MESSAGE_KEY = "priusfix-messages";
let creditQuery = "";

// Холбоо барих: мэдээлэл, зурвас илгээх форм, зургийн эх сурвалжийн хүснэгт
export async function renderContactPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.loading")) });

  try {
    const [{ hours }, credits] = await Promise.all([getServices(), getImageCredits()]);
    app.innerHTML = renderPageLayout({
      id: "contact",
      title: t("contact.title"),
      icon: "fa-address-card",
      subtitle: t("contact.text"),
      content: `
        <div class="columns">
          <div class="column is-5">${renderInfo(hours)}</div>
          <div class="column is-7">${renderForm()}</div>
        </div>
        ${renderCredits(credits)}
      `,
    });
    bindForm();
    bindCredits(credits);
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.error"), "danger") });
    console.error(error);
  }
}

function renderInfo(hours) {
  const item = (icon, label, value) => `
    <div class="media">
      <div class="media-left"><span class="icon is-medium has-text-primary"><i class="fas ${icon} fa-lg"></i></span></div>
      <div class="media-content"><p class="has-text-grey is-size-7">${label}</p><p class="has-text-weight-semibold">${value}</p></div>
    </div>`;
  const ex = `<span class="tag is-warning is-light">${t("pay.example")}</span>`;
  return `
    <div class="box app-contact-info">
      ${item("fa-location-dot", t("contact.address"), `${t("contact.addressValue")} ${ex}`)}
      ${item("fa-phone", t("book.phone"), `7700-0000 ${ex}`)}
      ${item("fa-envelope", "E-mail", `info@priusfix.mn ${ex}`)}
      ${item("fa-clock", t("contact.hours"), t("services.hours", { open: hours.open, close: hours.close }))}
      ${item("fa-car", t("contact.only"), "Toyota Prius 20 / 30 / α / 50 / Prime")}
    </div>`;
}

function renderForm() {
  return `
    <div class="box">
      <p class="title is-5"><i class="fas fa-comment-dots has-text-primary"></i> ${t("contact.write")}</p>
      <form id="contactForm" novalidate>
        <div class="field"><label class="label">${t("book.name")}</label><div class="control"><input class="input" name="name" /></div></div>
        <div class="field"><label class="label">${t("book.phone")}</label><div class="control"><input class="input" name="phone" type="tel" maxlength="8" placeholder="99xxxxxx" /></div></div>
        <div class="field"><label class="label">${t("contact.message")}</label><div class="control"><textarea class="textarea" name="message" rows="3"></textarea></div></div>
        <button class="button is-primary" type="submit"><span class="icon"><i class="fas fa-paper-plane"></i></span><span>${t("contact.send")}</span></button>
        <p id="contactStatus" class="mt-2"></p>
      </form>
    </div>`;
}

// Зурвасыг шалгаад localStorage-д хадгална (сервер рүү илгээхгүй)
function bindForm() {
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const status = document.getElementById("contactStatus");
    if (d.name.trim().length < 2 || !/^[6-9]\d{7}$/.test(d.phone.trim()) || d.message.trim().length < 5) {
      status.innerHTML = `<span class="has-text-danger">${t("contact.error")}</span>`;
      return;
    }
    const list = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "[]");
    list.push({ ...d, at: new Date().toISOString() });
    localStorage.setItem(MESSAGE_KEY, JSON.stringify(list));
    form.reset();
    status.innerHTML = `<span class="has-text-success"><i class="fas fa-check"></i> ${t("contact.sent")}</span>`;
  });
}

// Зургийн эх сурвалж (Wikimedia Commons) - хайлттай хүснэгт
function renderCredits(credits) {
  const licenses = credits.reduce((acc, c) => ({ ...acc, [c.license]: (acc[c.license] || 0) + 1 }), {});
  return `
    <div class="box app-credits">
      <div class="level">
        <div class="level-left"><p class="title is-5"><i class="fas fa-images has-text-primary"></i> ${t("contact.credits")} (${credits.length})</p></div>
        <div class="level-right"><input class="input is-small" id="creditSearch" placeholder="${t("contact.creditSearch")}" value="${escapeHtml(creditQuery)}" /></div>
      </div>
      <div class="tags">${Object.entries(licenses).map(([l, n]) => `<span class="tag is-info is-light">${escapeHtml(l)}: ${n}</span>`).join("")}</div>
      <div class="table-container app-credits-scroll">
        <table class="table is-fullwidth is-narrow is-striped">
          <thead><tr><th></th><th>${t("contact.file")}</th><th>${t("contact.author")}</th><th>${t("contact.license")}</th><th>${t("contact.source")}</th></tr></thead>
          <tbody id="creditRows"></tbody>
        </table>
      </div>
    </div>`;
}

function bindCredits(credits) {
  const rows = document.getElementById("creditRows");
  const draw = () => {
    const q = creditQuery.toLowerCase();
    rows.innerHTML = credits
      .filter((c) => !q || `${c.file} ${c.author} ${c.license}`.toLowerCase().includes(q))
      .map(
        (c) => `<tr>
          <td><img src="./img/products/${c.file}" alt="" class="app-credit-thumb" loading="lazy"></td>
          <td><code>${escapeHtml(c.file)}</code></td>
          <td>${escapeHtml(c.author)}</td>
          <td><span class="tag is-light">${escapeHtml(c.license)}</span></td>
          <td><a href="${escapeHtml(c.source)}" target="_blank" rel="noopener">Commons <i class="fas fa-arrow-up-right-from-square is-size-7"></i></a></td>
        </tr>`,
      )
      .join("");
  };
  document.getElementById("creditSearch").addEventListener("input", (e) => {
    creditQuery = e.target.value;
    draw();
  });
  draw();
}
