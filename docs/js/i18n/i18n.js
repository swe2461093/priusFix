import { translations } from "./translations.js";

const STORAGE_KEY = "priusfix-language";

// Одоогийн хэл: URL-ийн ?lang=mn|en эсвэл localStorage, үгүй бол "mn".
export function getCurrentLanguage() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "mn" || urlLang === "en") localStorage.setItem(STORAGE_KEY, urlLang);
  return localStorage.getItem(STORAGE_KEY) || "mn";
}

export function setLanguage(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
}

export function toggleLanguage() {
  setLanguage(getCurrentLanguage() === "mn" ? "en" : "mn");
}

// t("nav.home") -> "Нүүр" эсвэл "Home". {n} мэт хувьсагчийг params-аар солино.
export function t(key, params = {}) {
  const lang = getCurrentLanguage();
  let text = translations[lang]?.[key] ?? translations.mn[key] ?? key;
  Object.entries(params).forEach(([k, v]) => {
    text = text.replaceAll(`{${k}}`, v);
  });
  return text;
}

// Өгөгдөл дэх { mn: "...", en: "..." } объектоос одоогийн хэлний утгыг авна.
export function tr(value) {
  if (value && typeof value === "object") {
    return value[getCurrentLanguage()] ?? value.mn ?? "";
  }
  return value ?? "";
}
