// Картуудыг тор (grid) хэлбэрээр байрлуулах layout
// (номын 2.12-ийн gridPageLayout-ийн санаа: дээд талд хэрэгсэл, доор нь картын тор)
export function renderGridPageLayout({ toolbar = "", items = [], renderItem, size = "is-6-tablet is-4-desktop is-3-widescreen", aside = "" }) {
  return `
    ${toolbar ? `<div class="app-grid-toolbar mb-4">${toolbar}</div>` : ""}
    <div class="columns is-multiline app-grid">
      ${items.map((item) => `<div class="column ${size}">${renderItem(item)}</div>`).join("")}
    </div>
    ${aside}
  `;
}
