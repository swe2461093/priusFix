import { renderProductCards } from "../components/productCards.js";
import { tr } from "../i18n/i18n.js";

// Хайлтын төлөв: бүх өгөгдөл + хэрэглэгчийн сонголтууд
const state = {
  products: [],
  text: "",
  category: "",
  model: "",
  zone: "", // машины хэсэг (Нүүр хуудасны зурагнаас)
  sort: "default",
};

export function initProductData(products) {
  state.products = products;
}

// Section -> category -> тоо гэсэн бүлэглэл. Түлхүүр нь монгол нэр (URL-д ашиглана), label нь одоогийн хэлээр.
export function buildCategoryGroups(products) {
  return products.reduce((groups, p) => {
    const section = (groups[p.section.mn] ??= { label: tr(p.section), cats: {} });
    const cat = (section.cats[p.category.mn] ??= { label: tr(p.category), count: 0 });
    cat.count++;
    return groups;
  }, {});
}

// Нэр, код, ангилал, загвараар шүүгээд эрэмбэлнэ.
export function filterProducts() {
  const text = state.text.trim().toLowerCase();

  const result = state.products.filter((p) => {
    // Монгол, англи аль ч нэрээр хайж болно.
    const matchText =
      !text || p.name.mn.toLowerCase().includes(text) || p.name.en.toLowerCase().includes(text) || p.code.toLowerCase().includes(text);
    const matchCategory = !state.category || p.category.mn === state.category;
    const matchModel = !state.model || p.models.includes(state.model);
    const matchZone = !state.zone || p.zone === state.zone;
    return matchText && matchCategory && matchModel && matchZone;
  });

  const sorters = {
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    name: (a, b) => tr(a.name).localeCompare(tr(b.name)),
  };
  if (sorters[state.sort]) result.sort(sorters[state.sort]);

  return result;
}

function getSelectedInfo() {
  return Array.from(document.querySelectorAll('input[name="info"]:checked')).map((cb) => cb.value);
}

// Үр дүнг #resultArea-д зурна.
export function renderResults() {
  const area = document.getElementById("resultArea");
  if (area) area.innerHTML = renderProductCards(filterProducts(), getSelectedInfo());
}

// Хайлтын хуудасны бүх үйлдлийг холбоно.
export function bindSearchEvents() {
  const searchTxt = document.getElementById("searchTxt");
  const searchBtn = document.getElementById("searchBtn");

  const runSearch = () => {
    state.text = searchTxt.value;
    renderResults();
  };
  searchBtn?.addEventListener("click", runSearch);
  searchTxt?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });

  document.getElementById("modelSelect")?.addEventListener("change", (e) => {
    state.model = e.target.value;
    renderResults();
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderResults();
  });

  document.querySelectorAll('input[name="info"]').forEach((cb) => cb.addEventListener("change", renderResults));

  document.querySelectorAll(".app-cat-link").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.category;
      document.querySelectorAll(".app-cat-link").forEach((l) => l.classList.toggle("is-active", l === link));
      renderResults();
    });
  });
}

// Хуудас дахин нээгдэхэд хайлтын утгуудыг шинэчилнэ.
export function resetSearchState(query = {}) {
  state.text = query.q || "";
  state.category = query.cat || "";
  state.model = query.model || "";
  state.zone = query.zone || "";
  state.sort = "default";
}

export function getSearchState() {
  return state;
}
