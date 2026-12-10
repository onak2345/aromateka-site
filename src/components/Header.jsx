import { useEffect } from 'react';
import { useStore, EMPTY, CART } from '../utils/store.js';

const nav = [
  ['home', '#/', 'Главная'],
  ['catalog', '#/catalog', 'Каталог'],
  ['about', '#/about', 'О нас'],
  ['contacts', '#/contacts', 'Контакты'],
];

function Tools() {
  const [theme, setTheme] = useStore('theme', 'light');
  const [cart] = useStore('cart', CART);
  const [fav] = useStore('fav', EMPTY);
  const [cmp] = useStore('cmp', EMPTY);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const count = Object.values(cart).reduce((x, y) => x + y, 0);
  const search = (e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) location.hash = `/search/${encodeURIComponent(q)}`; };
  return (
    <div className="tools">
      <form onSubmit={search} role="search"><input className="search" name="q" type="search" placeholder="🔍 Поиск" aria-label="Поиск по сайту" /></form>
      <a className="icon-btn" href="#/favorites" title="Избранное" aria-label={`Избранное: ${fav.length}`}>♡{fav.length > 0 && <b>{fav.length}</b>}</a>
      <a className="icon-btn" href="#/compare" title="Сравнение" aria-label={`Сравнение: ${cmp.length}`}>⇄{cmp.length > 0 && <b>{cmp.length}</b>}</a>
      <a className="icon-btn" href="#/cart" title="Корзина" aria-label={`Корзина: ${count}`}>🛒{count > 0 && <b>{count}</b>}</a>
      <button type="button" className="icon-btn" title="Сменить тему" aria-label="Тёмная тема" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀' : '☾'}</button>
    </div>
  );
}

export function Header({ routeName }) {
  const active = routeName === 'product' ? 'catalog' : routeName === 'section' ? 'home' : routeName;
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="#/">Техно<span className="site-header__logo-accent">дом</span><small className="site-header__tagline">Техника для вашего дома</small></a>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {nav.map(([name, href, label]) => (
              <li className="site-nav__item" key={name}>
                <a className={`site-nav__link${active === name ? ' site-nav__link--active' : ''}`} href={href} aria-current={routeName === name ? 'page' : undefined}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <Tools />
      </div>
    </header>
  );
}
