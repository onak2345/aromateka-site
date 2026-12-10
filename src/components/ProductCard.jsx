import { calculateFinalPrice, formatPrice } from '../utils/price.js';

import { Actions } from './Shop.jsx';
import { Photo } from './Photo.jsx';

const SIZES = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw';

export function ProductCard({ product, onOrder }) {
  const hasDiscount = product.discountPercent > 0;
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const src = (w) => `images/${product.image}-${w}.jpg`;
  return (
    <article className={`product-card${product.badgeType ? ` product-card--${product.badgeType}` : ''}`}>
      {product.badge && <span className="product-card__badge">{product.badge}</span>}
      <Photo product={product} className="product-card__image" sizes={SIZES} />
      <div className="product-card__body">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__title"><a className="product-card__link" href={`#/product/${product.id}`}>{product.title}</a></h3>
        <p className="product-card__description">{product.description}</p>
        <dl className="product-card__meta">
          <div><dt>Мощность</dt><dd>{product.power}</dd></div>
          <div><dt>Гарантия</dt><dd>{product.warranty}</dd></div>
        </dl>
        <p className="product-card__price">
          {formatPrice(finalPrice)}
          {hasDiscount && <s className="product-card__old-price"><span className="visually-hidden">Старая цена: </span>{formatPrice(product.price)}</s>}
        </p>
        <div className="product-card__actions">
          <a className="text-link" href={`#/product/${product.id}`}>Подробнее <span aria-hidden="true">↗</span></a>
          <button className="button button--small product-card__order" type="button" onClick={(e) => onOrder(product, e.currentTarget)}>Заказать</button>
        </div>
        <Actions id={product.id} />
      </div>
    </article>
  );
}
