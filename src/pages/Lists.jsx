import { useState } from 'react';
import { products, getProduct } from '../data/products.js';
import { calculateFinalPrice, formatPrice } from '../utils/price.js';
import { useStore, EMPTY, CART } from '../utils/store.js';
import { ProductCard } from '../components/ProductCard.jsx';

const Page = ({ title, children }) => <div className="container section"><h1>{title}</h1>{children}</div>;
export const Grid = ({ items, onOrder }) => items.length
  ? <div className="products-grid">{items.map((p) => <ProductCard key={p.id} product={p} onOrder={onOrder} />)}</div>
  : <p>Пока пусто. <a href="#/catalog">Перейти в каталог</a></p>;

export function Favorites({ onOrder }) {
  const [fav] = useStore('fav', EMPTY);
  return <Page title="Избранное"><Grid items={products.filter((p) => fav.includes(p.id))} onOrder={onOrder} /></Page>;
}

export function Search({ query, onOrder }) {
  const q = decodeURIComponent(query || '').toLowerCase();
  const found = products.filter((p) => [p.title, p.brand, p.description, ...p.tags].join(' ').toLowerCase().includes(q));
  return <Page title={`Поиск: ${q}`}><Grid items={found} onOrder={onOrder} /></Page>;
}

export function Cart() {
  const [cart, setCart] = useStore('cart', CART);
  const [code, setCode] = useState('');
  const rows = Object.entries(cart).filter(([, n]) => n > 0).map(([id, n]) => [getProduct(id), n]).filter(([p]) => p);
  const sum = rows.reduce((s, [p, n]) => s + n * calculateFinalPrice(p.price, p.discountPercent), 0);
  const promo = code.trim().toUpperCase() === 'ДОМ5';
  const change = (id, d) => setCart({ ...cart, [id]: Math.max(0, cart[id] + d) });
  if (!rows.length) return <Page title="Корзина"><Grid items={[]} /></Page>;
  return (
    <Page title="Корзина">
      {rows.map(([p, n]) => (
        <p key={p.id}>{p.title}: <button className="chip" onClick={() => change(p.id, -1)} aria-label="Убавить">−</button> {n} <button className="chip" onClick={() => change(p.id, 1)} aria-label="Добавить">+</button></p>
      ))}
      <input className="order-form__input" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Промокод (ДОМ5)" aria-label="Промокод" />
      <h2>Итого: {formatPrice(promo ? sum * 0.95 : sum)}</h2>
      <a className="button" href="#/order">Оформить заявку</a>
    </Page>
  );
}

export function Compare() {
  const [cmp] = useStore('cmp', EMPTY);
  const items = products.filter((p) => cmp.includes(p.id));
  const rows = [['Цена', (p) => formatPrice(calculateFinalPrice(p.price, p.discountPercent))], ['Мощность', (p) => p.power], ['Гарантия', (p) => p.warranty], ['Рейтинг', (p) => p.rating]];
  return (
    <Page title="Сравнение">
      {items.length ? <div className="table-wrapper"><table className="product-table">
        <thead><tr><th>Параметр</th>{items.map((p) => <th key={p.id}>{p.title}</th>)}</tr></thead>
        <tbody>{rows.map(([k, f]) => <tr key={k}><th>{k}</th>{items.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>)}</tbody>
      </table></div> : <Grid items={[]} />}
    </Page>
  );
}
