// products.json (монгол) -> productsMnEn.json ({ mn, en } талбартай).
// Номын 2.9-ийн convertNutritionsEnMn.js-ийн санаа: толь бичгээр текст бүрийг орчуулна.
// Ажиллуулах: node tools/convertProductsMnEn.mjs
import fs from "node:fs";

const SRC = "src/data/products.json";
const OUT = "src/data/productsMnEn.json";
const dictionary = JSON.parse(fs.readFileSync("tools/dictionaryMnEn.json", "utf8"));
const missing = new Set();

// Толь бичигт байвал англи орчуулгыг, үгүй бол монголыг нь буцаана (тэмдэглэж авна).
function translate(mn) {
  if (mn in dictionary) return dictionary[mn];
  missing.add(mn);
  return mn;
}

const both = (mn) => ({ mn, en: translate(mn) });

// "<нэр>. <загвар> загварт тохирно. <брэнд> бараа, 1 жил баталгаатай." -> англи
function describeEn(p) {
  const warranty = p.warranty === "Баталгаагүй" ? "" : `, ${translate(p.warranty).toLowerCase()} warranty`;
  return `${translate(p.name)}. Fits ${p.models.join(", ")}. ${translate(p.brand)}${warranty}.`;
}

const products = JSON.parse(fs.readFileSync(SRC, "utf8"));

const converted = products.map((p) => ({
  code: p.code,
  section: both(p.section),
  category: both(p.category),
  name: both(p.name),
  models: p.models,
  price: p.price,
  old_price: p.old_price,
  brand: both(p.brand),
  warranty: both(p.warranty),
  stock: p.stock,
  zone: p.zone,
  description: { mn: p.description, en: describeEn(p) },
}));

fs.writeFileSync(OUT, JSON.stringify(converted, null, 2) + "\n", "utf8");
console.log(`${converted.length} бараа -> ${OUT}`);
if (missing.size) console.log("Орчуулгагүй:", [...missing]);
else console.log("Бүх утга орчуулагдсан.");
