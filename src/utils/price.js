// Функции из практической работы №15: форматирование цены, скидка, статус, описание.
export function formatPrice(price) {
  return `${Math.round(price).toLocaleString("ru-RU")} руб.`;
}

export function calculateDiscount(price, discountPercent) {
  return (price * discountPercent) / 100;
}

export function calculateFinalPrice(price, discountPercent) {
  return price - calculateDiscount(price, discountPercent);
}

export function getProductStatus(product) {
  if (product.isAvailable && product.price > 0) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

export function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  return `${product.title}: ${formatPrice(finalPrice)}, статус: ${getProductStatus(product)}.`;
}
