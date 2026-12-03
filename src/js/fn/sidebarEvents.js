// Гар утсан дээр sidebar-ийг нээх / хаах
export function bindSidebar() {
  const sidebar = document.querySelector(".app-sidebar");
  const overlay = document.querySelector(".app-sidebar-overlay");
  const openBtn = document.querySelector(".app-mobile-sidebar");
  const closeBtn = document.querySelector(".app-sidebar-close");
  if (!sidebar) return;

  const open = () => {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-active");
  };
  const close = () => {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-active");
  };

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);
}

// Ангиллын бүлэг (Сэлбэг, Тоноглол, Обуд...) дээр дарахад дэд жагсаалт нээгдэнэ/хаагдана.
export function bindMenuListToggle() {
  document.querySelectorAll(".app-toggle-sublist").forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      const li = toggle.closest("li");
      li.classList.toggle("is-open");
    });
  });
}
