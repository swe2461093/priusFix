let imageMap = {};
let creditMap = {};

// data/images.json болон зургийн эх сурвалжийн мэдээллийг нэг удаа ачаална.
export async function loadImages() {
  if (Object.keys(imageMap).length > 0) return;

  const [imgRes, creditRes] = await Promise.all([fetch("./data/images.json"), fetch("./data/imageCredits.json")]);
  if (!imgRes.ok) throw new Error("Failed to load images.json");

  imageMap = await imgRes.json(); // { "BR-001": ["img/products/BR-001_001.jpg", ...], ... }
  if (creditRes.ok) {
    const credits = await creditRes.json();
    creditMap = Object.fromEntries(credits.map((c) => [c.file, c]));
  }
}

// "BR-001" -> ["img/products/BR-001_001.jpg", "img/products/BR-001_002.jpg"]
export function getImagesByCode(code) {
  return imageMap[code] || [];
}

// Зургийн зохиогч, лиценз (Wikimedia Commons)
export function getImageCredit(src) {
  return creditMap[src.split("/").pop()] || null;
}