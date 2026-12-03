// Бүх хуудсанд нийтлэг гарчиг + агуулгын загвар
export function renderPageLayout({ id = "", title = "", subtitle = "", icon = "", content = "" }) {
  return `
    <section class="section app-page" id="${id}">
      <div class="container">
        ${
          title
            ? `
          <div class="app-page-head mb-5">
            <h2 class="title is-3 app-title">
              ${icon ? `<span class="icon has-text-primary mr-2"><i class="fas ${icon}"></i></span>` : ""}
              ${title}
            </h2>
            ${subtitle ? `<p class="subtitle is-6 has-text-grey">${subtitle}</p>` : ""}
          </div>`
            : ""
        }
        ${content}
      </div>
    </section>
  `;
}