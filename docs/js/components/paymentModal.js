import { formatPrice, escapeHtml } from "../fn/format.js";
import { saveOrder, clearCart } from "../services/cartService.js";
import { t, tr } from "../i18n/i18n.js";

// Төлбөрийн цонх: QPay, SocialPay, карт, дансаар.
// ТУРШИЛТЫН ГОРИМ: бодит банк руу холбогдохгүй, картын дугаар огт асуухгүй, мөнгө шилжихгүй.
export function openPaymentModal({ method, totals, checkout, onDone }) {
  document.getElementById("paymentModal")?.remove();
  const ref = `PF${Date.now().toString().slice(-6)}`; // гүйлгээний утга / нэхэмжлэхийн дугаар

  const modal = document.createElement("div");
  modal.id = "paymentModal";
  modal.className = "modal is-active app-pay-modal";
  modal.innerHTML = `
    <div class="modal-background"></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title"><i class="fas ${method.icon} has-text-primary"></i> ${escapeHtml(tr(method))}</p>
        <button class="delete" aria-label="close" data-close></button>
      </header>
      <section class="modal-card-body">
        <div class="notification is-warning is-light py-2 is-size-7">
          <i class="fas fa-flask"></i> ${t("pay.testMode")}
        </div>
        <p class="has-text-centered mb-3">${t("pay.amount")}: <b class="is-size-4 has-text-primary">${formatPrice(totals.total)}</b></p>
        <div id="payBody">${renderMethodBody(method.id, ref, checkout)}</div>
        <p id="payStatus" class="has-text-centered mt-3"></p>
      </section>
      <footer class="modal-card-foot app-pay-foot" id="payFoot">
        ${renderMethodButton(method.id)}
        <button class="button" data-close>${t("info.close")}</button>
      </footer>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.remove();
  modal.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));

  const status = modal.querySelector("#payStatus");
  const action = modal.querySelector("#payAction");

  // Төлбөр амжилттай болсон мэт харуулах (туршилт)
  const finish = (paid) => {
    const orderId = saveOrder({
      method: method.id,
      total: totals.total,
      status: paid ? "paid" : "pending",
      items: totals.lines.map((l) => ({ code: l.code, qty: l.qty, price: l.product.price })),
      delivery: totals.delivery.id,
    });
    clearCart();
    modal.querySelector("#payBody").innerHTML = `
      <div class="has-text-centered app-pay-success">
        <span class="icon is-large has-text-success"><i class="fas fa-circle-check fa-3x"></i></span>
        <h3 class="title is-4 mt-3">${paid ? t("pay.success") : t("pay.pending")}</h3>
        <p>${t("pay.orderNo")}: <b>${orderId}</b></p>
        <p>${t("pay.amount")}: <b>${formatPrice(totals.total)}</b> · ${escapeHtml(tr(method))}</p>
        <p class="is-size-7 has-text-grey mt-2">${t("pay.successNote")}</p>
      </div>`;
    status.textContent = "";
    modal.querySelector("#payFoot").innerHTML = `<a class="button is-primary" href="#/home" data-close>${t("pay.backHome")}</a>`;
    modal.querySelector("#payFoot [data-close]").addEventListener("click", close);
    onDone?.(orderId);
  };

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const loading = async (text, ms = 1500) => {
    action.classList.add("is-loading");
    status.innerHTML = `<span class="has-text-grey">${text}</span>`;
    await wait(ms);
    action.classList.remove("is-loading");
  };

  action.addEventListener("click", async () => {
    if (method.id === "qpay") {
      await loading(t("pay.checking"));
      finish(true);
    }
    if (method.id === "socialpay") {
      const phone = modal.querySelector("#spPhone");
      if (!action.dataset.sent) {
        if (!/^[6-9]\d{7}$/.test(phone.value.trim())) {
          phone.classList.add("is-danger");
          status.innerHTML = `<span class="has-text-danger">${t("pay.phoneError")}</span>`;
          return;
        }
        phone.classList.remove("is-danger");
        phone.disabled = true;
        await loading(t("pay.sending"), 1000);
        status.innerHTML = `<span class="has-text-success">${t("pay.invoiceSent", { phone: escapeHtml(phone.value) })}</span>`;
        action.dataset.sent = "1";
        action.querySelector("span:last-child").textContent = t("pay.check");
        return;
      }
      await loading(t("pay.checking"));
      finish(true);
    }
    if (method.id === "card") {
      await loading(t("pay.redirect"), 1800);
      finish(true);
    }
    if (method.id === "transfer") {
      finish(false);
    }
  });
}

function renderMethodBody(id, ref, checkout) {
  if (id === "qpay") {
    return `
      <div class="has-text-centered">
        <div class="app-qr">${renderFakeQr(ref)}<span class="app-qr-label">${t("pay.qrLabel")}</span></div>
        <p class="mt-2">${t("pay.qpayHint")}</p>
        <div class="tags is-centered mt-2">${checkout.banks.map((b) => `<span class="tag is-light">${escapeHtml(b)}</span>`).join("")}</div>
        <p class="is-size-7 has-text-grey">${t("pay.invoice")}: ${ref}</p>
      </div>`;
  }
  if (id === "socialpay") {
    return `
      <div class="field">
        <label class="label">${t("pay.phone")}</label>
        <div class="control has-icons-left">
          <input id="spPhone" class="input" type="tel" maxlength="8" placeholder="99xxxxxx" />
          <span class="icon is-left"><i class="fas fa-mobile-screen"></i></span>
        </div>
        <p class="help">${t("pay.socialHint")}</p>
      </div>`;
  }
  if (id === "card") {
    return `
      <div class="content has-text-centered">
        <p><i class="fab fa-cc-visa fa-2x"></i> <i class="fab fa-cc-mastercard fa-2x"></i> <i class="fas fa-credit-card fa-2x"></i></p>
        <p>${t("pay.cardHint")}</p>
        <p class="is-size-7 has-text-grey"><i class="fas fa-lock"></i> ${t("pay.cardSafe")}</p>
      </div>`;
  }
  const a = checkout.transferAccount;
  return `
    <table class="table is-fullwidth">
      <tbody>
        <tr><th>${t("pay.bank")}</th><td>${escapeHtml(a.bank)} ${t("pay.example")}</td></tr>
        <tr><th>${t("pay.account")}</th><td><code>${a.number}</code> ${t("pay.example")}</td></tr>
        <tr><th>${t("pay.receiver")}</th><td>${escapeHtml(a.name)} ${t("pay.example")}</td></tr>
        <tr><th>${t("pay.reference")}</th><td><b>${ref}</b></td></tr>
      </tbody>
    </table>
    <p class="is-size-7 has-text-grey">${t("pay.transferHint")}</p>`;
}

function renderMethodButton(id) {
  const labels = { qpay: "pay.check", socialpay: "pay.sendInvoice", card: "pay.toBank", transfer: "pay.transferred" };
  return `<button class="button is-primary" id="payAction"><span class="icon"><i class="fas fa-check"></i></span><span>${t(labels[id])}</span></button>`;
}

// Жинхэнэ биш, зөвхөн харагдах зориулалттай QR маягийн зураг (дугаараас тогтмол хэв гаргана).
function renderFakeQr(seedText) {
  const n = 25;
  let seed = [...seedText].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) >>> 0;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
  const finder = (x, y) => x < 7 && y < 7;
  const inFinder = (x, y) => finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
  let rects = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue;
      if (rnd() > 0.52) rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  const eye = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="200" height="200" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><g fill="#0b1f3a">${rects}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</g></svg>`;
}
