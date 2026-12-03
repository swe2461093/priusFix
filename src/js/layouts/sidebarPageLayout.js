// Зүүн талд sidebar (хайлт, шүүлт), баруун талд үндсэн агуулга бүхий хуудасны загвар
export function renderSidebarPageLayout({ pageId = "", sidebarContent = "", mainContent = "" }) {
  return `
    <div class="app-shell" id="${pageId}">
      <div class="app-sidebar-overlay"></div>

      <aside class="app-sidebar">
        <div class="app-sidebar-mobile-head">
          <button class="button is-small is-white app-sidebar-close" aria-label="close">
            <span class="icon"><i class="fas fa-xmark"></i></span>
          </button>
        </div>
        ${sidebarContent}
      </aside>

      <section class="app-main-content">
        <button class="button is-primary is-small app-mobile-sidebar mb-3">
          <span class="icon"><i class="fas fa-sliders"></i></span>
          <span>Шүүлт / Filter</span>
        </button>
        ${mainContent}
      </section>
    </div>
  `;
}
