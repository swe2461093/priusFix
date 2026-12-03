import { getImagesByCode } from "../services/imageService.js";
import { formatPrice, escapeHtml } from "../fn/format.js";
import { t, tr } from "../i18n/i18n.js";

// Машины хэсэг дээр дарахад тухайн хэсгийн сэлбэгүүдийг үнэтэй нь харуулах modal
// (номын 2.10-ийн аймаг дээр дарахад дээжийн жагсаалт гаргадаг infoModal-тай адил)
export function openInfoModal({ zoneId, zone, products }) {
  document.getElementById("infoModal")?.remove();

  const items = products.filter((p) => p.zone === zoneId);
  const total = items.reduce((s, p) => s + p.price, 0);
  const min = Math.min(...items.map((p) => p.price));
  const max = Math.max(...items.map((p) => p.price));

  const modal = document.createElement("div");
  modal.id = "infoModal";
  modal.className = "modal is-active app-info-modal";
  modal.innerHTML = `
    <div class="modal-background" data-close></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">
          <span class="icon has-text-primary"><i class="fas ${zone.icon}"></i></span> ${escapeHtml(tr(zone))}
        </p>
        <button class="delete" aria-label="close" data-close></button>
      </header>
      <section class="modal-card-body">
        ${
          items.length
            ? `<p class="mb-3 has-text-grey">${t("info.summary", { n: items.length, min: formatPrice(min), max: formatPrice(max) })}</p>
               <table class="table is-fullwidth is-hoverable is-narrow">
                 <tbody>
                   ${items.map((p) => renderRow(p)).join("")}
                 </tbody>
               </table>`
            : `<p>${t("search.noMatch")}</p>`
        }
      </section>
      <footer class="modal-card-foot app-info-foot">
        <a class="button is-primary" href="#/parts?zone=${zoneId}" data-close>
          <span class="icon"><i class="fas fa-list"></i></span><span>${t("info.viewAll")}</span>
        </a>
        <button class="button" data-close>${t("info.close")}</button>
      </footer>
    </div>
  `;
  document.body.appendChild(modal);
  document.documentElement.classList.add("is-clipped");

  const close = () => {
    modal.remove();
    document.documentElement.classList.remove("is-clipped");
  };
  modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", close));
  document.addEventListener("keydown", function onEsc(e) {
    if (e.key === "Escape") {
      close();
      document.removeEventListener("keydown", onEsc);
    }
  });
  return { total };
}

function renderRow(p) {
  const img = getImagesByCode(p.code)[0];
  return `
    <tr>
      <td style="width:72px">${img ? `<img src="./${img}" alt="" class="app-info-thumb">` : ""}</td>
      <td>
        <b>${escapeHtml(tr(p.name))}</b><br>
        <span class="is-size-7 has-text-grey">${p.code} · ${escapeHtml(tr(p.category))}</span>
      </td>
      <td class="has-text-right has-text-weight-bold has-text-primary" style="white-space:nowrap">${formatPrice(p.price)}</td>
      <td style="width:44px"><button class="button is-small is-primary is-light" data-add-cart="${p.code}" title="${t("cart.add")}"><i class="fas fa-cart-plus"></i></button></td>
    </tr>
  `;
}
