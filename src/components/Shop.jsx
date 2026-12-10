import { useState } from 'react';
import { useStore, toggle, EMPTY, CART } from '../utils/store.js';

export function Actions({ id }) {
  const [, setCart] = useStore('cart', CART);
  const [fav, setFav] = useStore('fav', EMPTY);
  const [cmp, setCmp] = useStore('cmp', EMPTY);
  return (
    <div className="shop-actions">
      <button type="button" className="button button--small" onClick={() => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))}>В корзину</button>
      <button type="button" className="chip" aria-pressed={fav.includes(id)} onClick={() => setFav(toggle(id))}>♥ Избранное</button>
      <button type="button" className="chip" aria-pressed={cmp.includes(id)} onClick={() => setCmp(toggle(id))}>⇄ Сравнить</button>
    </div>
  );
}

export function Reviews({ id }) {
  const [all, setAll] = useStore('reviews', CART);
  const [stars, setStars] = useState(5);
  const list = all[id] || EMPTY;
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    setAll({ ...all, [id]: [...list, { name: f.get('name'), text: f.get('text'), stars }] });
    e.target.reset();
  };
  return (
    <section className="container section">
      <h2 className="section__title">Отзывы ({list.length})</h2>
      {list.map((r, i) => <p key={i}><strong>{r.name}</strong> {'★'.repeat(r.stars)}<br />{r.text}</p>)}
      <form className="order-form" onSubmit={submit}>
        <input className="order-form__input" name="name" required placeholder="Ваше имя" aria-label="Имя" />
        <select className="order-form__select" value={stars} onChange={(e) => setStars(+e.target.value)} aria-label="Оценка">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select>
        <textarea className="order-form__textarea" name="text" required placeholder="Отзыв" aria-label="Отзыв" />
        <button className="button">Оставить отзыв</button>
      </form>
    </section>
  );
}
