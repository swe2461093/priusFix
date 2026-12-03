import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { getProducts } from "../services/productService.js";
import { loadImages, getImagesByCode } from "../services/imageService.js";
import { getCheckout } from "../services/dataService.js";
import { getCart, setQty, removeFromCart } from "../services/cartService.js";
import { calculateCart } from "../fn/cartCalc.js";
import { openPaymentModal } from "../components/paymentModal.js";
import { formatPrice, escapeHtml } from "../fn/format.js";
import { t, tr } from "../i18n/i18n.js";

// Сонголтууд хуудас дахин зурагдахад алдагдахгүй байх
const options = { deliveryId: "pickup", install: false, payment: "qpay" };

export async function renderCartPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.loading")) });

  try {
    const [products, , checkout] = await Promise.all([getProducts(), loadImages(), getCheckout()]);
    const draw = () => {
      const totals = calculateCart(getCart(), products, checkout, options);
      app.innerHTML = renderPageLayout({
        id: "cart",
        title: t("cart.title"),
        icon: "fa-cart-shopping",
        subtitle: t("cart.count", { n: totals.count }),
        content: totals.lines.length ? renderCart(totals, checkout) : renderEmpty(),
      });
      bindCart(totals, checkout, draw);
    };
    draw();
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("parts.error"), "danger") });
    console.error(error);
  }
}

function renderEmpty() {
  return `
    ${renderNotification(`<i class="fas fa-cart-arrow-down"></i> ${t("cart.empty")}`, "info")}
    <a class="button is-primary" href="#/parts"><span class="icon"><i class="fas fa-gears"></i></span><span>${t("cart.goParts")}</span></a>
  `;
}

function renderCart(totals, checkout) {
  return `
    <div class="columns">
      <div class="column is-8">
        <div class="box p-0 app-cart-box">
          <table class="table is-fullwidth is-hoverable app-cart-table">
            <thead>
              <tr><th></th><th>${t("cart.item")}</th><th>${t("cart.price")}</th><th>${t("cart.qty")}</th><th class="has-text-right">${t("cart.sum")}</th><th></th></tr>
            </thead>
            <tbody>${totals.lines.map(renderLine).join("")}</tbody>
          </table>
        </div>

        <div class="box">
          <p class="title is-6"><i class="fas fa-truck has-text-primary"></i> ${t("cart.delivery")}</p>
          ${checkout.delivery
            .map(
              (d) => `
            <label class="radio is-block mb-2 ml-0">
              <input type="radio" name="delivery" value="${d.id}" ${d.id === options.deliveryId ? "checked" : ""} />
              ${escapeHtml(tr(d))} — <b>${d.price ? formatPrice(d.price) : t("cart.free")}</b>
            </label>`,
            )
            .join("")}
          <hr class="my-3" />
          <label class="checkbox">
            <input type="checkbox" id="installChk" ${options.install ? "checked" : ""} />
            <b>${t("cart.install")}</b> <span class="has-text-grey is-size-7">— ${t("cart.installHint")}</span>
          </label>
        </div>
      </div>

      <div class="column is-4">
        <div class="box app-summary">
          <p class="title is-5">${t("cart.summary")}</p>
          ${row(t("cart.subtotal"), formatPrice(totals.subtotal))}
          ${totals.savings ? row(t("cart.savings"), `<span class="has-text-danger">-${formatPrice(totals.savings)}</span>`) : ""}
          ${row(t("cart.installFee"), formatPrice(totals.installTotal))}
          ${row(t("cart.deliveryFee"), totals.deliveryPrice ? formatPrice(totals.deliveryPrice) : t("cart.free"))}
          <hr class="my-2" />
          ${row(`<b>${t("cart.total")}</b>`, `<b class="is-size-4 has-text-primary">${formatPrice(totals.total)}</b>`)}
          <p class="is-size-7 has-text-grey has-text-right">${t("cart.vat", { vat: formatPrice(totals.vat) })}</p>

          <p class="title is-6 mt-4">${t("cart.payWith")}</p>
          <div class="app-pay-options">
            ${checkout.payments
              .map(
                (p) => `
              <label class="app-pay-option ${p.id === options.payment ? "is-selected" : ""}">
                <input type="radio" name="payment" value="${p.id}" ${p.id === options.payment ? "checked" : ""} />
                <span class="icon"><i class="fas ${p.icon}"></i></span>
                <span><b>${escapeHtml(tr(p))}</b><br><small class="has-text-grey">${escapeHtml(tr(p.note))}</small></span>
              </label>`,
              )
              .join("")}
          </div>
          <button class="button is-primary is-fullwidth is-medium mt-4" id="payBtn">
            <span class="icon"><i class="fas fa-lock"></i></span><span>${t("cart.pay")}</span>
          </button>
          <p class="is-size-7 has-text-grey mt-2"><i class="fas fa-flask"></i> ${t("pay.testMode")}</p>
        </div>
      </div>
    </div>
  `;
}

function renderLine(l) {
  const img = getImagesByCode(l.code)[0];
  return `
    <tr>
      <td style="width:96px">${img ? `<img src="./${img}" alt="" class="app-cart-thumb">` : ""}</td>
      <td><b>${escapeHtml(tr(l.product.name))}</b><br><span class="is-size-7 has-text-grey">${l.code} · ${escapeHtml(tr(l.product.category))}</span>
        ${l.installFee ? `<br><span class="tag is-info is-light">${t("cart.installFee")}: ${formatPrice(l.installFee)}</span>` : ""}</td>
      <td style="white-space:nowrap">${formatPrice(l.product.price)}</td>
      <td>
        <div class="field has-addons app-qty">
          <p class="control"><button class="button is-small" data-qty="${l.code}" data-d="-1">−</button></p>
          <p class="control"><input class="input is-small has-text-centered" type="number" min="1" max="99" value="${l.qty}" data-qty-input="${l.code}" /></p>
          <p class="control"><button class="button is-small" data-qty="${l.code}" data-d="1">+</button></p>
        </div>
      </td>
      <td class="has-text-right has-text-weight-bold" style="white-space:nowrap">${formatPrice(l.sum)}</td>
      <td><button class="delete" title="${t("cart.remove")}" data-remove="${l.code}"></button></td>
    </tr>
  `;
}

const row = (label, value) => `<div class="level is-mobile mb-1"><span class="level-left">${label}</span><span class="level-right">${value}</span></div>`;

function bindCart(totals, checkout, draw) {
  document.querySelectorAll("[data-qty]").forEach((b) =>
    b.addEventListener("click", () => {
      const line = totals.lines.find((l) => l.code === b.dataset.qty);
      setQty(line.code, line.qty + Number(b.dataset.d));
      draw();
    }),
  );
  document.querySelectorAll("[data-qty-input]").forEach((inp) =>
    inp.addEventListener("change", () => {
      setQty(inp.dataset.qtyInput, Number(inp.value) || 1);
      draw();
    }),
  );
  document.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => {
      removeFromCart(b.dataset.remove);
      draw();
    }),
  );
  document.querySelectorAll('input[name="delivery"]').forEach((r) =>
    r.addEventListener("change", () => {
      options.deliveryId = r.value;
      draw();
    }),
  );
  document.getElementById("installChk")?.addEventListener("change", (e) => {
    options.install = e.target.checked;
    draw();
  });
  document.querySelectorAll('input[name="payment"]').forEach((r) =>
    r.addEventListener("change", () => {
      options.payment = r.value;
      draw();
    }),
  );
  document.getElementById("payBtn")?.addEventListener("click", () => {
    const method = checkout.payments.find((p) => p.id === options.payment);
    openPaymentModal({ method, totals, checkout, onDone: () => setTimeout(draw, 0) });
  });
}
