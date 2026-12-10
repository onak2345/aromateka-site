import { useEffect } from 'react';
import { products } from '../data/products.js';
import { ProductCard } from '../components/ProductCard.jsx';

export function Home({ onOrder, section }) {
  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView();
  }, [section]);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">Техника для дома</p>
            <h1 className="hero__title" id="hero-title">Техника, которая <em>экономит</em> ваше время.</h1>
            <p className="hero__text">Кофемашины, блендеры, чайники и другая бытовая техника для кухни. Сравнивайте характеристики, выбирайте подходящую модель и оставляйте заявку онлайн.</p>
            <div className="hero__actions">
              <a className="button" href="#/catalog">Перейти в каталог <span aria-hidden="true">↗</span></a>
              <a className="button button--outline" href="#/section/advantages">Наши преимущества</a>
            </div>
            <p className="hero__counter"><strong>{products.length}</strong> моделей в каталоге</p>
          </div>
          <picture className="hero__picture">
            <source media="(min-width: 1200px)" srcSet="images/hero-desktop.jpg" />
            <source media="(min-width: 768px)" srcSet="images/hero-tablet.jpg" />
            <img className="hero__image" src="images/hero-mobile.jpg" width="480" height="600" alt="Чайник, кофемашина и блендер на светло-синем фоне" />
          </picture>
        </div>
      </section>

      <section className="families" aria-label="Категории техники">
        <ul className="families__list container">
          <li>Кофемашины</li><li>Блендеры</li><li>Чайники</li><li>Тостеры</li><li>Миксеры</li><li>Мультиварки</li>
        </ul>
      </section>

      <section className="section" id="advantages" aria-labelledby="advantages-title">
        <div className="container">
          <p className="eyebrow">Почему Технодом</p>
          <h2 className="section__title" id="advantages-title">Быстро. <em>Надёжно.</em> Понятно.</h2>
          <ul className="advantages">
            <li className="advantages__item"><span className="advantages__number" aria-hidden="true">01</span><span className="advantages__icon" aria-hidden="true">➜</span><h3 className="advantages__title">Быстрая доставка</h3><p>Привозим заказы в течение 2–3 дней по всему городу.</p></li>
            <li className="advantages__item"><span className="advantages__number" aria-hidden="true">02</span><span className="advantages__icon" aria-hidden="true">✓</span><h3 className="advantages__title">Гарантия</h3><p>На всю технику действует официальная гарантия до 24 месяцев.</p></li>
            <li className="advantages__item"><span className="advantages__number" aria-hidden="true">03</span><span className="advantages__icon" aria-hidden="true">☎</span><h3 className="advantages__title">Поддержка</h3><p>Помогаем выбрать модель и отвечаем на вопросы по телефону и почте.</p></li>
          </ul>
        </div>
      </section>

      <div className="section section--tinted">
        <div className="container page-layout">
          <section id="popular" aria-labelledby="popular-title">
            <div className="section__head">
              <div>
                <p className="eyebrow">Популярные товары</p>
                <h2 className="section__title" id="popular-title">Выбор <em>покупателей.</em></h2>
              </div>
              <a className="text-link" href="#/catalog">Весь каталог <span aria-hidden="true">↗</span></a>
            </div>
            <div className="products-grid">
              {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} onOrder={onOrder} />)}
            </div>
          </section>
          <aside className="info-box" aria-labelledby="info-title">
            <p className="eyebrow">Не знаете, что выбрать?</p>
            <h2 className="info-box__title" id="info-title">Подскажем <em>подходящую модель.</em></h2>
            <p>Оставьте заявку, и менеджер свяжется с вами в течение рабочего дня.</p>
            <a className="button" href="#/order">Оставить заявку <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </div>

      
    </>
  );
}
