// Жижиг JSON / SVG файлуудыг нэг удаа ачаалж cache-лах нийтлэг service
// (номын 2.10-ийн txtService, mapService-ийн санааг нэгтгэсэн)
const cache = {};

async function load(path, type = "json") {
  if (cache[path]) return cache[path];
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  cache[path] = type === "json" ? await res.json() : await res.text();
  return cache[path];
}

export const getTxt = () => load("./data/txt.json"); // танилцуулга, машины хэсгүүдийн нэр
export const getCarSvg = () => load("./img/prius.svg", "text"); // интерактив машины зураг
export const getCheckout = () => load("./data/checkout.json"); // хүргэлт, суурилуулалтын үнэ
export const getServices = () => load("./data/services.json"); // засварын үйлчилгээ
export const getImageCredits = () => load("./data/imageCredits.json"); // зургийн эх сурвалж
