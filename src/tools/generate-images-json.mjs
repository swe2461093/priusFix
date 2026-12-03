// Build script: img/products хавтсан дахь зургуудыг уншиж data/images.json үүсгэнэ.
// Ажиллуулах: npm run build:images  (эсвэл node src/tools/generate-images-json.mjs)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(srcDir, "img", "products");
const outFile = path.join(srcDir, "data", "images.json");

// "BR-001_002.jpg" -> код "BR-001"
const images = {};
for (const file of fs.readdirSync(imgDir).sort()) {
  const match = file.match(/^([A-Z]{2}-\d{3})_\d{3}\.(jpg|jpeg|png|webp)$/i);
  if (!match) continue;
  const code = match[1];
  (images[code] ??= []).push(`img/products/${file}`);
}

fs.writeFileSync(outFile, JSON.stringify(images, null, 2));
console.log(`images.json: ${Object.keys(images).length} бараа, ${Object.values(images).flat().length} зураг`);