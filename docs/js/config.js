// Төслийн тохиргоо: өгөгдлийн файлын зам, машины загварууд
export const CONFIG = {
  dataPath: "./data/productsMnEn.json", // tools/convertProductsMnEn.mjs-ээр үүссэн { mn, en } өгөгдөл
  currency: "₮",
};

// Сайт зөвхөн Toyota Prius-д зориулагдсан тул загварын жагсаалт
export const PRIUS_MODELS = [
  { id: "Prius 20", years: "2003–2009" },
  { id: "Prius 30", years: "2009–2015" },
  { id: "Prius α (40)", years: "2011–2021" },
  { id: "Prius 50", years: "2015–2022" },
  { id: "Prius 60", years: "2023 –" },
];
// Ангилал бүрийн Font Awesome дүрс
export const CATEGORY_ICONS = {
  "Хөдөлгүүр": "fa-oil-can",
  "Гибрид систем": "fa-car-battery",
  "Тоормос": "fa-circle-stop",
  "Түдгэлзүүр": "fa-arrows-up-down",
  "Гэрэл, цахилгаан": "fa-lightbulb",
  "Их бие": "fa-car-side",
  "Салон": "fa-couch",
  "Электроник": "fa-tv",
  "Гадна чимэглэл": "fa-wand-magic-sparkles",
  "Обуд": "fa-circle-dot",
  "Дугуй": "fa-life-ring",
  "Дугуйн дагалдах хэрэгсэл": "fa-screwdriver-wrench",
};
