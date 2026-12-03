import { PRIUS_MODELS } from "../config.js";
import { buildSlots, takenSlots, saveBooking } from "../services/bookingService.js";
import { formatPrice, escapeHtml } from "../fn/format.js";
import { t, tr } from "../i18n/i18n.js";

// Огноо -> "YYYY-MM-DD" (орон нутгийн цагаар)
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Засварын цаг авах форм бүхий modal (номын 2.12-ийн form + modal)
export function openBookingModal({ service, hours, onSaved }) {
  document.getElementById("bookingModal")?.remove();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (hours.closedDays.includes(tomorrow.getDay())) tomorrow.setDate(tomorrow.getDate() + 1);

  const modal = document.createElement("div");
  modal.id = "bookingModal";
  modal.className = "modal is-active app-booking-modal";
  modal.innerHTML = `
    <div class="modal-background" data-close></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title"><span class="icon has-text-primary"><i class="fas ${service.icon}"></i></span> ${escapeHtml(tr(service.name))}</p>
        <button class="delete" aria-label="close" data-close></button>
      </header>
      <section class="modal-card-body">
        <p class="mb-3 has-text-grey">${t("services.from")} <b>${formatPrice(service.price)}</b> · ${t("services.minutes", { n: service.duration })}</p>
        <form id="bookingForm" novalidate>
          <div class="columns is-multiline is-variable is-2">
            ${field("name", t("book.name"), `<input class="input" name="name" autocomplete="name" />`, "fa-user")}
            ${field("phone", t("book.phone"), `<input class="input" name="phone" type="tel" maxlength="8" placeholder="99xxxxxx" />`, "fa-phone")}
            ${field("model", t("book.model"), `<div class="select is-fullwidth"><select name="model">${PRIUS_MODELS.map((m) => `<option>${m.id}</option>`).join("")}</select></div>`)}
            ${field("plate", t("book.plate"), `<input class="input" name="plate" placeholder="1234 УБА" />`, "fa-hashtag")}
            ${field("date", t("book.date"), `<input class="input" name="date" type="date" min="${isoDate(tomorrow)}" value="${isoDate(tomorrow)}" />`)}
            ${field("time", t("book.time"), `<div class="select is-fullwidth"><select name="time"></select></div>`)}
          </div>
          <div class="field">
            <label class="label">${t("book.note")}</label>
            <textarea class="textarea" name="note" rows="2" placeholder="${t("book.notePh")}"></textarea>
          </div>
        </form>
        <p id="bookStatus" class="mt-2"></p>
      </section>
      <footer class="modal-card-foot app-pay-foot" id="bookFoot">
        <button class="button is-primary" id="bookSubmit"><span class="icon"><i class="fas fa-calendar-check"></i></span><span>${t("book.submit")}</span></button>
        <button class="button" data-close>${t("info.close")}</button>
      </footer>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.remove();
  modal.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));

  const form = modal.querySelector("#bookingForm");
  const status = modal.querySelector("#bookStatus");
  const allSlots = buildSlots(hours);

  // Сонгосон өдрийн чөлөөтэй цагуудыг харуулах
  const fillSlots = () => {
    const taken = takenSlots(form.date.value);
    form.time.innerHTML = allSlots
      .map((s) => `<option value="${s}" ${taken.includes(s) ? "disabled" : ""}>${s}${taken.includes(s) ? ` — ${t("book.taken")}` : ""}</option>`)
      .join("");
    const free = allSlots.find((s) => !taken.includes(s));
    if (free) form.time.value = free;
  };
  form.date.addEventListener("change", fillSlots);
  fillSlots();

  modal.querySelector("#bookSubmit").addEventListener("click", () => {
    const data = Object.fromEntries(new FormData(form));
    const errors = validate(data, hours);
    form.querySelectorAll(".input, .select").forEach((el) => el.classList.remove("is-danger"));
    form.querySelectorAll(".help.is-danger").forEach((el) => (el.textContent = ""));
    if (Object.keys(errors).length) {
      Object.entries(errors).forEach(([key, msg]) => {
        form.querySelector(`[name="${key}"]`)?.closest(".control")?.querySelector(".input, .select")?.classList.add("is-danger");
        form.querySelector(`[data-err="${key}"]`).textContent = msg;
      });
      status.innerHTML = `<span class="has-text-danger">${t("book.fix")}</span>`;
      return;
    }
    const id = saveBooking({ service: service.id, ...data });
    modal.querySelector(".modal-card-body").innerHTML = `
      <div class="has-text-centered">
        <span class="icon is-large has-text-success"><i class="fas fa-calendar-check fa-3x"></i></span>
        <h3 class="title is-4 mt-3">${t("book.done")}</h3>
        <p>${t("book.number")}: <b>${id}</b></p>
        <p><b>${escapeHtml(data.date)} ${escapeHtml(data.time)}</b> · ${escapeHtml(tr(service.name))}</p>
        <p class="is-size-7 has-text-grey mt-2">${t("book.doneNote")}</p>
      </div>`;
    modal.querySelector("#bookFoot").innerHTML = `<button class="button is-primary" data-close>${t("info.close")}</button>`;
    modal.querySelector("#bookFoot [data-close]").addEventListener("click", close);
    onSaved?.(id);
  });
}

function field(name, label, control, icon = "") {
  return `
    <div class="column is-6">
      <div class="field">
        <label class="label">${label}</label>
        <div class="control ${icon ? "has-icons-left" : ""}">
          ${control}
          ${icon ? `<span class="icon is-left"><i class="fas ${icon}"></i></span>` : ""}
        </div>
        <p class="help is-danger" data-err="${name}"></p>
      </div>
    </div>`;
}

// Формын шалгалт: алдаатай талбар бүрт мессеж буцаана
function validate(d, hours) {
  const e = {};
  if (d.name.trim().length < 2) e.name = t("book.errName");
  if (!/^[6-9]\d{7}$/.test(d.phone.trim())) e.phone = t("pay.phoneError");
  if (!/^\d{4}\s?[А-ЯӨҮЁ]{3}$/i.test(d.plate.trim())) e.plate = t("book.errPlate");
  const day = new Date(`${d.date}T00:00`);
  if (!d.date || day < new Date(new Date().toDateString())) e.date = t("book.errDate");
  else if (hours.closedDays.includes(day.getDay())) e.date = t("book.errClosed");
  if (!d.time) e.time = t("book.errTime");
  return e;
}
