import { Breadcrumbs, PageHero } from '../components/Layout.jsx';
import { ContactList, mapUrls } from '../components/Footer.jsx';
import { site } from '../data/site.js';
import { FormStatus, useFormSubmit } from '../components/useFormSubmit.jsx';

export function Contacts() {
  const [status, onSubmit] = useFormSubmit();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Контакты' }]} />
      <PageHero eyebrow="Контакты" title={<>Свяжитесь <em>с нами</em></>} text="Ответим на вопросы о технике, доставке и гарантии. Напишите нам или оставьте заявку." />
      <div className="container section contacts-layout">
        <section aria-labelledby="contacts-title">
          <h2 className="section__title section__title--small" id="contacts-title">Как с нами связаться</h2>
          <ContactList className="contact-list--page" />
          <p>Мы на связи ежедневно. По телефону удобно уточнить наличие товара, срок доставки и готовность заказа к самовывозу.</p>
          <p>На почту присылайте вопросы по гарантии и возврату: укажите модель, дату покупки и опишите ситуацию, при необходимости приложите фото.</p>
          <p>{site.pickup.text}</p>
          <p>Хотите выбрать технику? <a href="#/order">Оставьте заявку</a>.</p>
        </section>
        <section aria-labelledby="feedback-title">
          <h2 className="section__title section__title--small" id="feedback-title">Форма обратной связи</h2>
          <form className="order-form order-form--single" action="#" onSubmit={onSubmit}>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-name">Имя *</label>
              <input className="order-form__input" id="fb-name" name="name" type="text" autoComplete="name" required minLength={2} />
            </div>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-email">E-mail *</label>
              <input className="order-form__input" id="fb-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-message">Сообщение *</label>
              <textarea className="order-form__textarea" id="fb-message" name="message" required maxLength={500}></textarea>
            </div>
            <div className="order-form__group order-form__group--check">
              <input id="fb-agree" name="agree" type="checkbox" required />
              <label htmlFor="fb-agree">Согласен на обработку персональных данных *</label>
            </div>
            <FormStatus status={status} />
            <button className="button" type="submit">Отправить</button>
          </form>
        </section>
      </div>
      <section className="container section" aria-labelledby="route-title">
        <h2 className="section__title" id="route-title">Как пройти</h2>
        <h3>Пешком от метро</h3>
        <ol>
          <li>Выйдите из метро в сторону улицы Примерной.</li>
          <li>Идите прямо около 5 минут до дома 1.</li>
          <li>Вход в магазин со стороны улицы, ориентир — вывеска «Технодом».</li>
        </ol>
        <h3>На автобусе</h3>
        <p>Доезжайте до остановки «Улица Примерная», от неё до магазина около 2 минут пешком.</p>
        <h3>На машине</h3>
        <p>Укажите в навигаторе адрес: {site.address}. Заложите время на поиск парковки поблизости.</p>
        <h2 className="section__title">Перед визитом</h2>
        <p>Позвоните нам, чтобы уточнить, есть ли нужная модель и готов ли ваш заказ. Для получения заказа назовите имя и телефон, указанные в заявке.</p>
        <h2 className="section__title">Частые вопросы</h2>
        <div className="faq">
          <details className="faq__item"><summary>Можно прийти без заявки?</summary><p>Да, в часы работы магазина. Наличие модели лучше уточнить заранее.</p></details>
          <details className="faq__item"><summary>Сколько хранится заказ?</summary><p>3 дня после сообщения о готовности.</p></details>
          <details className="faq__item"><summary>Куда писать по гарантии?</summary><p>На почту {site.email}: укажите модель и дату покупки.</p></details>
        </div>
      </section>
      <section className="container section" aria-labelledby="map-title">
        <h2 className="section__title" id="map-title">Мы на карте</h2>
        <p>Адрес магазина: {site.address}. {site.hours}.</p>
        <iframe className="map" title={`Карта: ${site.address}`} src={mapUrls().embed} loading="lazy" />
        <a href={mapUrls().open} target="_blank" rel="noopener noreferrer">Открыть карту целиком</a>
      </section>
    </>
  );
}
