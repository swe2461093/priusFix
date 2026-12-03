import { getImagesByCode, getImageCredit } from "../services/imageService.js";
import { escapeHtml } from "../fn/format.js";
import { t } from "../i18n/i18n.js";

// Сэлбэгийн зургийг slideshow хэлбэрээр харуулах modal (номын 2.8-ийн imageModal-тай адил)
let images = [];
let index = 0;

function getModal() {
  let modal = document.getElementById("imageModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "imageModal";
  modal.className = "modal app-image-modal";
  modal.innerHTML = `
    <div class="modal-background"></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title" id="imageModalTitle"></p>
        <button class="delete" aria-label="close" data-close></button>
      </header>
      <section class="modal-card-body">
        <figure class="app-image-stage">
          <img id="imageModalImg" alt="" />
          <button class="button is-dark app-image-nav is-prev" id="imagePrev" title="${t("image.prev")}">
            <i class="fas fa-chevron-left"></i>
          </button>
          <button class="button is-dark app-image-nav is-next" id="imageNext" title="${t("image.next")}">
            <i class="fas fa-chevron-right"></i>
          </button>
        </figure>
        <p class="has-text-centered mt-2"><span class="tag is-dark" id="imageCounter"></span></p>
        <p class="is-size-7 has-text-grey mt-2" id="imageCredit"></p>
      </section>
      <footer class="modal-card-foot">
        <button class="button is-primary" id="imageFull">
          <span class="icon"><i class="fas fa-expand"></i></span><span>${t("image.full")}</span>
        </button>
      </footer>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelector(".modal-background").addEventListener("click", closeImageModal);
  modal.querySelector("[data-close]").addEventListener("click", closeImageModal);
  modal.querySelector("#imagePrev").addEventListener("click", () => show(index - 1));
  modal.querySelector("#imageNext").addEventListener("click", () => show(index + 1));
  modal.querySelector("#imageFull").addEventListener("click", () => modal.querySelector("#imageModalImg").requestFullscreen?.());

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-active")) return;
    if (e.key === "Escape") closeImageModal();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  return modal;
}

// i дугаартай зургийг харуулна (эхнээс/төгсгөлөөс эргэлдэнэ)
function show(i) {
  const modal = getModal();
  index = (i + images.length) % images.length;
  const src = images[index];
  modal.querySelector("#imageModalImg").src = `./${src}`;
  modal.querySelector("#imageCounter").textContent = `${index + 1} / ${images.length}`;

  const c = getImageCredit(src);
  modal.querySelector("#imageCredit").innerHTML = c
    ? `${t("image.credit")}: ${escapeHtml(c.author)} · ${escapeHtml(c.license)} · <a href="${c.source}" target="_blank" rel="noopener">Wikimedia Commons (${t("image.source")})</a>`
    : "";

  const many = images.length > 1;
  modal.querySelectorAll(".app-image-nav").forEach((b) => (b.style.display = many ? "" : "none"));
}

export function openImageModal(code, title) {
  images = getImagesByCode(code);
  if (!images.length) return;
  const modal = getModal();
  modal.querySelector("#imageModalTitle").textContent = `${code} · ${title}`;
  show(0);
  modal.classList.add("is-active");
  document.documentElement.classList.add("is-clipped");
}

export function closeImageModal() {
  document.getElementById("imageModal")?.classList.remove("is-active");
  document.documentElement.classList.remove("is-clipped");
}

// Үр дүнгийн хэсэг дэх "Зураг (n)" товч болон зураг дээр дарахад modal нээгдэнэ.
export function bindImageButtons(container) {
  container?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-image-code]");
    if (btn) openImageModal(btn.dataset.imageCode, btn.dataset.imageTitle);
  });
}
