import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderGridPageLayout } from "../layouts/gridPageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderServiceCard } from "../components/serviceCard.js";
import { openBookingModal } from "../components/bookingModal.js";
import { getServices } from "../services/dataService.js";
import { loadImages } from "../services/imageService.js";
import { getBookings, cancelBooking } from "../services/bookingService.js";
import { escapeHtml } from "../fn/format.js";
import { t, tr } from "../i18n/i18n.js";

let filter = "all";

// Засварын үйлчилгээнүүд (services.json) -> grid, "Цаг авах" -> bookingModal
export async function renderServicesPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.loading")) });

  try {
    const [{ services, hours }] = await Promise.all([getServices(), loadImages()]);
    const allTags = [...new Map(services.flatMap((s) => s.tags).map((tg) => [tg.mn, tg])).values()];

    const draw = () => {
      const items = filter === "all" ? services : services.filter((s) => s.tags.some((tg) => tg.mn === filter));
      app.innerHTML = renderPageLayout({
        id: "services",
        title: t("services.title"),
        icon: "fa-screwdriver-wrench",
        subtitle: t("services.hours", { open: hours.open, close: hours.close }),
        content: renderGridPageLayout({
          toolbar: renderToolbar(allTags),
          items,
          renderItem: renderServiceCard,
          aside: renderMyBookings(services),
        }),
      });

      app.querySelectorAll("[data-filter]").forEach((b) =>
        b.addEventListener("click", () => {
          filter = b.dataset.filter;
          draw();
        }),
      );
      app.querySelectorAll("[data-book]").forEach((b) =>
        b.addEventListener("click", () => {
          const service = services.find((s) => s.id === b.dataset.book);
          openBookingModal({ service, hours, onSaved: () => setTimeout(draw, 0) });
        }),
      );
      app.querySelectorAll("[data-cancel]").forEach((b) =>
        b.addEventListener("click", () => {
          cancelBooking(b.dataset.cancel);
          draw();
        }),
      );
    };
    draw();
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.error"), "danger") });
    console.error(error);
  }
}

function renderToolbar(tags) {
  const btn = (value, label) =>
    `<button class="button is-small is-rounded ${filter === value ? "is-primary" : "is-light"}" data-filter="${value}">${escapeHtml(label)}</button>`;
  return `<div class="buttons">${btn("all", t("services.all"))}${tags.map((tg) => btn(tg.mn, tr(tg))).join("")}</div>`;
}

function renderMyBookings(services) {
  const list = getBookings();
  return `
    <div class="box mt-5 app-my-bookings">
      <p class="title is-5"><i class="fas fa-calendar-days has-text-primary"></i> ${t("book.my")} (${list.length})</p>
      ${
        list.length
          ? `<table class="table is-fullwidth is-narrow">
              <thead><tr><th>${t("book.number")}</th><th>${t("book.service")}</th><th>${t("book.date")}</th><th>${t("book.time")}</th><th>${t("book.model")}</th><th></th></tr></thead>
              <tbody>
                ${list
                  .map((b) => {
                    const s = services.find((x) => x.id === b.service);
                    return `<tr><td><code>${b.id}</code></td><td>${escapeHtml(s ? tr(s.name) : b.service)}</td><td>${escapeHtml(b.date)}</td><td>${escapeHtml(b.time)}</td><td>${escapeHtml(b.model)}</td>
                      <td><button class="button is-small is-danger is-light" data-cancel="${b.id}">${t("book.cancel")}</button></td></tr>`;
                  })
                  .join("")}
              </tbody>
            </table>`
          : `<p class="has-text-grey">${t("book.none")}</p>`
      }
    </div>`;
}
