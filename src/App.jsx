import { useEffect, useRef, useState } from 'react';
import { useRoute } from './utils/router.js';
import { getProduct } from './data/products.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { OrderDialog } from './components/OrderDialog.jsx';
import { BackToTop } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { Catalog } from './pages/Catalog.jsx';
import { Product } from './pages/Product.jsx';
import { Order } from './pages/Order.jsx';
import { Contacts } from './pages/Contacts.jsx';
import { About } from './pages/About.jsx';

import { Cart, Favorites, Compare, Search } from './pages/Lists.jsx';

const TITLES = {
  cart: 'Корзина — Технодом',
  favorites: 'Избранное — Технодом',
  compare: 'Сравнение — Технодом',
  search: 'Поиск — Технодом',
  home: 'Технодом — бытовая техника для дома',
  section: 'Технодом — бытовая техника для дома',
  catalog: 'Каталог техники — Технодом',
  order: 'Заявка — Технодом',
  contacts: 'Контакты — Технодом',
  about: 'О нас — Технодом',
};

export default function App() {
  const route = useRoute();
  const [orderProduct, setOrderProduct] = useState(null);
  const mainRef = useRef(null);

  useEffect(() => {
    const product = route.name === 'product' ? getProduct(route.param) : null;
    document.title = product ? `${product.title} — Технодом` : TITLES[route.name] || 'Страница не найдена — Технодом';
    if (route.name !== 'section') window.scrollTo(0, 0);
  }, [route.name, route.param]);

  let page;
  switch (route.name) {
    case 'home': page = <Home onOrder={setOrderProduct} />; break;
    case 'section': page = <Home onOrder={setOrderProduct} section={route.param} />; break;
    case 'catalog': page = <Catalog onOrder={setOrderProduct} />; break;
    case 'product': page = <Product id={route.param} />; break;
    case 'order': page = <Order />; break;
    case 'contacts': page = <Contacts />; break;
    case 'about': page = <About />; break;
    case 'cart': page = <Cart />; break;
    case 'favorites': page = <Favorites onOrder={setOrderProduct} />; break;
    case 'compare': page = <Compare />; break;
    case 'search': page = <Search query={route.param} onOrder={setOrderProduct} />; break;
    default: page = <div className="container section"><h1>Страница не найдена</h1><p><a href="#/">На главную</a></p></div>;
  }

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}>Перейти к основному содержимому</a>
      <div className="sticky-top">
        <Header routeName={route.name} />
      </div>
      <main id="main" ref={mainRef} tabIndex={-1}>{page}</main>
      <Footer />
      <OrderDialog product={orderProduct} onClose={() => setOrderProduct(null)} />
      <BackToTop />
    </>
  );
}
