// Хуудсууд дээр харуулах сэлбэг, тоноглолын жишээ (бодит зураг + үнэ).
// Зургууд: Wikimedia Commons (CC / Public Domain) – эх сурвалж data/imageCredits.json-д.
const img = (code, n = 1) => `./img/products/${code}_00${n}.jpg`;

export const SHOWCASE = {
  // Нүүр хуудасны онцлох бараа
  home: [
    { code: "HY-001", name: { mn: "Гибрид батарей, шинэ", en: "Hybrid battery, new" }, price: 3200000, old: 3500000, img: img("HY-001") },
    { code: "WH-002", name: { mn: "17 инч хар спорт обуд (4ш)", en: "17\" black sport rims (4 pcs)" }, price: 2450000, old: 2690000, img: img("WH-002") },
    { code: "AC-006", name: { mn: "Android дэлгэц 10 инч", en: "10\" Android head unit" }, price: 890000, old: 990000, img: img("AC-006") },
    { code: "AC-001", name: { mn: "Арьсан суудлын бүрээс", en: "Leather seat covers" }, price: 450000, old: 520000, img: img("AC-001") },
    { code: "BR-001", name: { mn: "Урд колодк", en: "Front brake pads" }, price: 85000, old: 99000, img: img("BR-001") },
    { code: "WH-005", name: { mn: "Өвлийн дугуй 195/65R15 (4ш)", en: "Winter tyres 195/65R15 (4 pcs)" }, price: 1480000, old: 1600000, img: img("WH-005") },
    { code: "AC-011", name: { mn: "Арын спойлер", en: "Rear spoiler" }, price: 220000, img: img("AC-011") },
    { code: "LI-001", name: { mn: "Урд LED гэрэл (баруун)", en: "Front LED headlight (right)" }, price: 750000, img: img("LI-001") },
  ],
  // Сэлбэгийн хуудас: сэлбэг, чимэглэл, обуд-дугуй
  parts: [
    { code: "EN-001", name: { mn: "Тосны шүүр", en: "Oil filter" }, price: 18000, img: img("EN-001") },
    { code: "EN-002", name: { mn: "Агаар шүүр", en: "Air filter" }, price: 35000, img: img("EN-002") },
    { code: "EN-004", name: { mn: "Иридиум свеча (4ш)", en: "Iridium spark plugs (4 pcs)" }, price: 120000, old: 140000, img: img("EN-004") },
    { code: "EN-005", name: { mn: "Хөдөлгүүрийн тос 0W-20, 4л", en: "Engine oil 0W-20, 4 L" }, price: 98000, img: img("EN-005") },
    { code: "HY-002", name: { mn: "Гибрид батарей, сэргээсэн", en: "Hybrid battery, reconditioned" }, price: 1450000, img: img("HY-002") },
    { code: "HY-006", name: { mn: "12V туслах аккумлятор", en: "12V auxiliary battery" }, price: 420000, img: img("HY-006") },
    { code: "BR-003", name: { mn: "Урд тоормосны диск (хос)", en: "Front brake discs (pair)" }, price: 180000, img: img("BR-003") },
    { code: "SU-001", name: { mn: "Урд амортизатор (хос)", en: "Front shock absorbers (pair)" }, price: 380000, img: img("SU-001") },
    { code: "BO-002", name: { mn: "Цахилгаан хажуугийн толь", en: "Power side mirror" }, price: 320000, img: img("BO-002") },
    { code: "AC-002", name: { mn: "3D шалны хивс", en: "3D floor mats" }, price: 180000, img: img("AC-002") },
    { code: "WH-001", name: { mn: "15 инч хайлшин обуд (4ш)", en: "15\" alloy rims (4 pcs)" }, price: 1650000, img: img("WH-001") },
    { code: "WH-010", name: { mn: "TPMS даралтын мэдрэгч (4ш)", en: "TPMS sensors (4 pcs)" }, price: 320000, img: img("WH-010") },
  ],
  // Засварын үйлчилгээ
  services: [
    { code: "SV-01", name: { mn: "Гибрид батарей шалгах, солих", en: "Hybrid battery check & replacement" }, price: 150000, img: img("HY-003") },
    { code: "SV-02", name: { mn: "Тоормосны засвар", en: "Brake service" }, price: 60000, img: img("BR-006") },
    { code: "SV-03", name: { mn: "Тос, шүүр солих", en: "Oil & filter change" }, price: 35000, img: img("EN-001", 2) },
    { code: "SV-04", name: { mn: "Дугуй угсрах, тэнцвэржүүлэх", en: "Tyre fitting & balancing" }, price: 40000, img: img("WH-007") },
  ],
  // Сагсны жишээ
  cart: [
    { code: "BR-001", name: { mn: "Урд колодк", en: "Front brake pads" }, price: 85000, qty: 1, img: img("BR-001") },
    { code: "EN-005", name: { mn: "Хөдөлгүүрийн тос 0W-20, 4л", en: "Engine oil 0W-20, 4 L" }, price: 98000, qty: 2, img: img("EN-005") },
    { code: "WH-009", name: { mn: "Цоожтой гайк (иж бүрдэл)", en: "Locking wheel nuts (set)" }, price: 65000, qty: 1, img: img("WH-009") },
  ],
};
