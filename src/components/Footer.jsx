import { site } from '../data/site.js';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './Icons.jsx';

export function mapUrls() {
  const { lat, lon, zoom } = site.map;
  const d = 0.004;
  const bbox = [lon - d * 2, lat - d, lon + d * 2, lat + d].join('%2C');
  return {
    embed: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`,
    open: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`,
  };
}

export function ContactList({ className = '' }) {
  return (
    <ul className={`contact-list ${className}`}>
      <li className="contact-list__item"><PinIcon /><span>{site.address}</span></li>
      <li className="contact-list__item"><PhoneIcon /><a href={site.phoneHref}>{site.phone}</a></li>
      <li className="contact-list__item"><ClockIcon /><span>{site.hours}</span></li>
      <li className="contact-list__item"><MailIcon /><a href={`mailto:${site.email}`}>{site.email}</a></li>
    </ul>
  );
}

export function Footer() {
  const marks = { vk: 'ВК', max: 'М' };
  return (
    <footer className="site-footer sf">
      <div className="sf__grid">
        <div>
          <p className="sf__logo">ТЕХНОДОМ<span>.</span></p>
          <p>Ваш помощник в выборе техники для дома.</p>
        </div>
        <nav aria-label="Навигация в подвале">
          <h2>Навигация</h2>
          <p className="sf__nav"><a href="#/">Главная</a><a href="#/catalog">Каталог</a><a href="#/about">О нас</a></p>
        </nav>
        <div>
          <h2>Связаться</h2>
          <ul className="contact-list sf__contacts">
            {[[PinIcon, site.address], [PhoneIcon, site.phone], [ClockIcon, site.hours], [MailIcon, site.email]].map(([Icon, text]) => (
              <li className="contact-list__item" key={text}><Icon /><a href="#/contacts">{text}</a></li>
            ))}
          </ul>
          <h2 className="sf__caps">Мы в соцсетях</h2>
          <div className="sf__social">
            {site.social.map((x) => <a key={x.id} href={x.href} target="_blank" rel="noopener noreferrer"><b aria-hidden="true">{marks[x.id]}</b>{x.label}<span aria-hidden="true">↗</span></a>)}
          </div>
        </div>
      </div>
      <div className="sf__bottom">
        <span>&copy; 2026 Технодом. Все права защищены.</span>
      </div>
    </footer>
  );
}
