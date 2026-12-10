import { useMemo, useState } from 'react';
import { categories, products } from '../data/products.js';
import { calculateFinalPrice } from '../utils/price.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { Breadcrumbs, PageHero } from '../components/Layout.jsx';

export function Catalog({ onOrder }) {
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('popular');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => (category === 'all' || p.category === category) && (!q || p.title.toLowerCase().includes(q)));
    const price = (p) => calculateFinalPrice(p.price, p.discountPercent);
    if (sort === 'price-asc') return [...list].sort((a, b) => price(a) - price(b));
    if (sort === 'price-desc') return [...list].sort((a, b) => price(b) - price(a));
    return list;
  }, [category, sort, query]);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Каталог' }]} />
      <PageHero eyebrow="Каталог" title={<>Каталог <em>техники</em></>} text="Шесть моделей для кухни с ценой, мощностью и гарантией. Выберите подходящую и оставьте заявку." />
      <div className="container section">
        <div className="catalog-layout">
          <aside className="catalog-filters" aria-labelledby="filters-title">
            <h2 className="catalog-filters__title" id="filters-title">Фильтры</h2>
            <form className="filters-form" action="#" onSubmit={(e) => e.preventDefault()}>
              <div className="order-form__group">
                <label className="order-form__label" htmlFor="filter-search">Поиск по названию</label>
                <input className="order-form__input" id="filter-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Например, чайник" />
              </div>
              <div className="order-form__group">
                <label className="order-form__label" htmlFor="filter-category">Категория</label>
                <select className="order-form__select" id="filter-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
              <div className="order-form__group">
                <label className="order-form__label" htmlFor="filter-sort">Сортировка</label>
                <select className="order-form__select" id="filter-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="popular">По популярности</option>
                  <option value="price-asc">Сначала дешёвые</option>
                  <option value="price-desc">Сначала дорогие</option>
                </select>
              </div>
            </form>
          </aside>
          <section className="catalog-products" aria-labelledby="products-title">
            <h2 id="products-title" className="visually-hidden">Список товаров</h2>
            <p className="catalog-count" role="status">Найдено товаров: {visible.length}</p>
            {visible.length === 0 ? (
              <p>По вашему запросу ничего не найдено. Измените фильтры.</p>
            ) : (
              <div className="products-grid">
                {visible.map((p) => <ProductCard key={p.id} product={p} onOrder={onOrder} />)}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
