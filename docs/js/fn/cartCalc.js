// Сагсны үнийн тооцоо (номын 2.11-ийн calculationTable-ийн санаа: хэмжээ x утга = дүн, нийт).
// cart = [{code, qty}], products = productsMnEn.json, checkout = checkout.json
export function calculateCart(cart, products, checkout, { deliveryId = "pickup", install = false } = {}) {
  const lines = cart
    .map((l) => {
      const product = products.find((p) => p.code === l.code);
      if (!product) return null;
      const installFee = install ? (checkout.installFees[product.category.mn] || 0) * l.qty : 0;
      return {
        ...l,
        product,
        sum: product.price * l.qty, // мөрийн дүн
        saved: product.old_price ? (product.old_price - product.price) * l.qty : 0, // хямдралаар хэмнэсэн
        installFee,
      };
    })
    .filter(Boolean);

  const delivery = checkout.delivery.find((d) => d.id === deliveryId) || checkout.delivery[0];
  const subtotal = lines.reduce((s, l) => s + l.sum, 0);
  const savings = lines.reduce((s, l) => s + l.saved, 0);
  const installTotal = lines.reduce((s, l) => s + l.installFee, 0);
  const deliveryPrice = lines.length ? delivery.price : 0;
  const total = subtotal + installTotal + deliveryPrice;

  return {
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    subtotal,
    savings,
    installTotal,
    delivery,
    deliveryPrice,
    total,
    vat: Math.round(total - total / 1.1), // үүнд НӨАТ 10% багтсан
  };
}
