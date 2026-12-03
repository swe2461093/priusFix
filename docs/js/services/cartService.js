// Сагс ба захиалгыг localStorage-д хадгална. Өөрчлөгдөх бүрд "cart-change" event цацна (navbar-ийн тоо шинэчлэгдэнэ).
const CART_KEY = "priusfix-cart";
const ORDER_KEY = "priusfix-orders";

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cart-change", { detail: cartCount() }));
}

// [{ code: "BR-001", qty: 2 }, ...]
export const getCart = () => read(CART_KEY);
export const cartCount = () => getCart().reduce((s, l) => s + l.qty, 0);

export function addToCart(code, qty = 1) {
  const cart = getCart();
  const line = cart.find((l) => l.code === code);
  if (line) line.qty += qty;
  else cart.push({ code, qty });
  saveCart(cart);
}

export function setQty(code, qty) {
  const cart = getCart()
    .map((l) => (l.code === code ? { ...l, qty: Math.min(99, Math.max(0, qty)) } : l))
    .filter((l) => l.qty > 0); // 0 болсон мөрийг хасна
  saveCart(cart);
}

export const removeFromCart = (code) => setQty(code, 0);
export const clearCart = () => saveCart([]);

// Захиалгыг хадгалж дугаар буцаана: PF-20261204-1234
export function saveOrder(order) {
  const d = new Date();
  const id = `PF-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
  const orders = read(ORDER_KEY);
  orders.push({ id, date: d.toISOString(), ...order });
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  return id;
}

export const getOrders = () => read(ORDER_KEY);
