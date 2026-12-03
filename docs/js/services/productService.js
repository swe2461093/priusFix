import { CONFIG } from "../config.js";

let cache = null; // Өгөгдлийг нэг л удаа татаж, дараа нь санах ойгоос өгнө.

// products.json-оос бүх барааны жагсаалтыг авна.
export async function getProducts() {
  if (cache) return cache;

  const response = await fetch(CONFIG.dataPath);
  if (!response.ok) {
    throw new Error(`Failed to load ${CONFIG.dataPath}`);
  }

  cache = await response.json();
  return cache;
}