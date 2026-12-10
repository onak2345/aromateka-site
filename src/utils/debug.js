// ПР15: вывод результатов работы функций в консоль.
import { products } from '../data/products.js';
import { calculateDiscount, calculateFinalPrice, createProductSummary, formatPrice, getProductStatus } from './price.js';

export function logProductDemo() {
  const product = products[0];
  const isHighRated = product.rating >= 4.5 && product.discountPercent > 0;
  console.log('React-приложение запущено');
  console.table(product);
  console.log('Цена:', formatPrice(product.price));
  console.log('Размер скидки:', formatPrice(calculateDiscount(product.price, product.discountPercent)));
  console.log('Итоговая цена:', formatPrice(calculateFinalPrice(product.price, product.discountPercent)));
  console.log('Статус:', getProductStatus(product));
  console.log('Высокий рейтинг и есть скидка:', isHighRated);
  console.log(createProductSummary(product));
}
