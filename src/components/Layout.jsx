import { useEffect, useState } from 'react';

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__text">{text}</p>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <ol className="breadcrumbs__list">
        <li className="breadcrumbs__item"><a className="breadcrumbs__link" href="#/">Главная</a></li>
        {items.map((it) => (
          <li className="breadcrumbs__item" key={it.label} aria-current={it.href ? undefined : 'page'}>
            {it.href ? <a className="breadcrumbs__link" href={it.href}>{it.label}</a> : it.label}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY >= 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" aria-label="Наверх" onClick={() => window.scrollTo({ top: 0 })}><span aria-hidden="true">↑</span></button>;
}
