import { getProduct } from '../data/products.js';
import { calculateFinalPrice, formatPrice, getProductStatus } from '../utils/price.js';
import { Breadcrumbs } from '../components/Layout.jsx';

import { useEffect } from 'react';
import { Actions, Reviews } from '../components/Shop.jsx';
import { Photo } from '../components/Photo.jsx';
import { useStore, EMPTY } from '../utils/store.js';

export function Product({ id }) {
  const product = getProduct(id);
  const [seen, setSeen] = useStore('seen', EMPTY);
  useEffect(() => { if (product) setSeen((l) => [product.id, ...l.filter((x) => x !== product.id)].slice(0, 4)); }, [id]);
  if (!product) {
    return (
      <div className="container section">
        <h1>Товар не найден</h1>
        <p><a href="#/catalog">Вернуться в каталог</a></p>
      </div>
    );
  }
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  return (
    <>
      <Breadcrumbs items={[{ label: 'Каталог', href: '#/catalog' }, { label: product.title }]} />
      <section className="container section product-page" aria-labelledby="product-title">
        <Photo product={product} className="product-page__image" sizes="(max-width: 1023px) 100vw, 50vw" />
        <div className="product-page__info">
          <p className="eyebrow">Карточка товара</p>
          <p className="product-card__brand">{product.brand}</p>
          <h1 className="product-page__title" id="product-title">{product.title}</h1>
          <ul className="tags">{product.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>{product.description} {product.about}</p>
          <dl className="product-card__meta product-page__meta">
            <div><dt>Мощность</dt><dd>{product.power}</dd></div>
            <div><dt>Рейтинг</dt><dd>{product.rating}</dd></div>
            <div><dt>Гарантия</dt><dd>{product.warranty}</dd></div>
          </dl>
          <p className="product-page__price">{formatPrice(finalPrice)}
            {product.discountPercent > 0 && <s className="product-card__old-price"><span className="visually-hidden">Старая цена: </span>{formatPrice(product.price)}</s>}
          </p>
          <p className="product-output">
            {product.discountPercent > 0 ? `Цена со скидкой ${product.discountPercent}%` : 'Цена без скидки'}: {formatPrice(finalPrice)} ({getProductStatus(product).toLowerCase()})
          </p>
          <Actions id={product.id} />
          <div className="hero__actions">
            <a className="button" href="#/order">Оставить заявку <span aria-hidden="true">↗</span></a>
            <a className="button button--outline" href="#/catalog">Вернуться в каталог</a>
          </div>
        </div>
      </section>

      <section className="section section--tinted" aria-labelledby="notes-title">
        <div className="container">
          <p className="eyebrow">Особенности</p>
          <h2 className="section__title" id="notes-title">Что внутри <em>модели.</em></h2>
          <ol className="notes">
            {product.features.map(([label, title, text], i) => (
              <li className="notes__item" key={label}><p className="eyebrow">{`0${i + 1} / ${label}`}</p><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section" aria-labelledby="specs-title">
        <p className="eyebrow">Технические данные</p>
        <h2 className="section__title" id="specs-title">Характеристики</h2>
        <div className="table-wrapper">
          <table className="product-table">
            <caption>Основные характеристики: {product.title}</caption>
            <thead><tr><th scope="col">Параметр</th><th scope="col">Значение</th></tr></thead>
            <tbody>
              {product.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              <tr><th scope="row">Наличие</th><td>{getProductStatus(product)}, склад в Москве</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section" aria-labelledby="faq-title">
        <p className="eyebrow">Есть вопросы?</p>
        <h2 className="section__title" id="faq-title">Частые вопросы.</h2>
        <div className="faq">
          <details className="faq__item"><summary>Как получить товар?</summary><p>Доставка по городу занимает 2–3 дня. Также можно оформить самовывоз из магазина: адрес и часы работы указаны внизу страницы.</p></details>
          <details className="faq__item"><summary>Есть ли гарантия?</summary><p>Да, на модель действует официальная гарантия: {product.warranty}</p></details>
          <details className="faq__item"><summary>Как оформить заявку?</summary><p>Нажмите «Оставить заявку», заполните форму, и менеджер свяжется с вами в течение рабочего дня.</p></details>
        </div>
      </section>
      <Reviews id={product.id} key={product.id} />
      <p className="container">Вы недавно смотрели: {seen.filter((x) => x !== product.id).map((x) => <a key={x} href={`#/product/${x}`} style={{ marginRight: 12 }}>{getProduct(x)?.title}</a>)}</p>
    </>
  );
}
