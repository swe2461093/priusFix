// Хуудсыг зүүн, баруун хоёр багана болгоно (гар утсан дээр дээрээс доош).
export function renderSplitPageLayout({ id = "", left = "", right = "", leftSize = "is-5" }) {
  return `
    <section class="section app-page" id="${id}">
      <div class="container">
        <div class="columns is-variable is-6 is-vcentered">
          <div class="column ${leftSize}">${left}</div>
          <div class="column">${right}</div>
        </div>
      </div>
    </section>
  `;
}
