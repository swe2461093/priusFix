// Бодит зурагтай сэлбэгийн картууд. lang = "mn" | "en"
const money = (n) => n.toLocaleString("en-US") + "₮";

export function renderPhotoGrid(items, lang = "mn") {
  return `
    <div class="columns is-multiline mt-3">
      ${items
        .map(
          (p) => `
        <div class="column is-6-tablet is-3-desktop">
          <div class="card" style="height:100%">
            <div class="card-image">
              <figure class="image is-4by3">
                <img src="${p.img}" alt="${p.name[lang]}" loading="lazy" style="object-fit:cover">
              </figure>
              ${p.old ? `<span class="tag is-danger" style="position:absolute;top:8px;left:8px">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : ""}
            </div>
            <div class="card-content">
              <p class="is-size-7 has-text-grey">${p.code}</p>
              <p class="title is-6 mb-2">${p.name[lang]}</p>
              <p class="has-text-weight-bold" style="color:#0e9f6e;font-size:1.15rem">
                ${money(p.price)} ${p.old ? `<del class="has-text-grey is-size-7">${money(p.old)}</del>` : ""}
              </p>
              ${p.code.startsWith("SV") ? "" : `<button class="button is-primary is-small is-fullwidth mt-2" data-add-cart="${p.code}"><span class="icon"><i class="fas fa-cart-plus"></i></span><span>${lang === "en" ? "Add to cart" : "Сагсанд нэмэх"}</span></button>`}
            </div>
          </div>
        </div>`,
        )
        .join("")}
    </div>
    <p class="is-size-7 has-text-grey">${lang === "en" ? "Photos" : "Зураг"}: Wikimedia Commons (CC BY / CC BY-SA / Public Domain)</p>
  `;
}

// Сагсны жишээ хүснэгт (зурагтай)
export function renderCartTable(items, lang = "mn") {
  const total = items.reduce((s, p) => s + p.price * p.qty, 0);
  const h = lang === "en" ? ["Item", "Price", "Qty", "Sum", "Total"] : ["Бараа", "Үнэ", "Тоо", "Дүн", "Нийт"];
  return `
    <table class="table is-fullwidth is-hoverable mt-3">
      <thead><tr><th></th><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th><th>${h[3]}</th></tr></thead>
      <tbody>
        ${items
          .map(
            (p) => `<tr>
          <td style="width:110px"><img src="${p.img}" alt="${p.name[lang]}" style="width:96px;height:72px;object-fit:cover;border-radius:6px"></td>
          <td><b>${p.name[lang]}</b><br><span class="is-size-7 has-text-grey">${p.code}</span></td>
          <td>${money(p.price)}</td><td>${p.qty}</td><td><b>${money(p.price * p.qty)}</b></td></tr>`,
          )
          .join("")}
      </tbody>
      <tfoot><tr><th colspan="4" class="has-text-right">${h[4]}:</th><th style="color:#0e9f6e">${money(total)}</th></tr></tfoot>
    </table>
  `;
}
