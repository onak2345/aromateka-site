import { products } from '../data/products.js';
import { Breadcrumbs, PageHero } from '../components/Layout.jsx';
import { FormStatus, useFormSubmit } from '../components/useFormSubmit.jsx';

export function Order() {
  const [status, onSubmit] = useFormSubmit();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Заявка' }]} />
      <PageHero eyebrow="Заявка" title={<>Оставьте заявку <em>на товар</em></>} text="Выберите модель и оставьте контакты, менеджер свяжется с вами. Поля, отмеченные звёздочкой, обязательны." />
      <div className="container section">
        <form className="order-form order-form--page" action="#" onSubmit={onSubmit}>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-name">Ваше имя *</label>
            <input className="order-form__input" id="order-name" name="name" type="text" autoComplete="name" required minLength={2} />
          </div>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-email">Электронная почта *</label>
            <input className="order-form__input" id="order-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-phone">Телефон</label>
            <input className="order-form__input" id="order-phone" name="phone" type="tel" autoComplete="tel" pattern="[0-9 +\-]{7,}" title="Не менее 7 символов: цифры, пробел, + и дефис" />
          </div>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-date">Желаемая дата связи</label>
            <input className="order-form__input" id="order-date" name="date" type="date" />
          </div>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-category">Что вас интересует? *</label>
            <select className="order-form__select" id="order-category" name="category" required defaultValue="">
              <option value="" disabled>Выберите категорию</option>
              <option>Кофемашины</option>
              <option>Блендеры и миксеры</option>
              <option>Чайники и тостеры</option>
              <option>Мультиварки</option>
              <option>Пока не знаю — нужна консультация</option>
            </select>
          </div>
          <div className="order-form__group">
            <label className="order-form__label" htmlFor="order-product">Интересующая модель</label>
            <select className="order-form__select" id="order-product" name="product">
              {products.map((p) => <option key={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div className="order-form__group order-form__group--wide">
            <label className="order-form__label" htmlFor="order-delivery">Получение</label>
            <select className="order-form__select" id="order-delivery" name="delivery">
              <option>Доставка</option>
              <option>Самовывоз из магазина</option>
            </select>
          </div>
          <div className="order-form__group order-form__group--wide">
            <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
            <textarea className="order-form__textarea" id="order-comment" name="comment" maxLength={500}></textarea>
          </div>
          <div className="order-form__group order-form__group--wide order-form__group--check">
            <input id="order-agree" name="agree" type="checkbox" required />
            <label htmlFor="order-agree">Я согласен(на) на обработку указанных данных *</label>
          </div>
          <FormStatus status={status} wide />
          <div className="order-form__group order-form__group--wide">
            <button className="button" type="submit">Отправить заявку</button>
          </div>
        </form>
      </div>
    </>
  );
}
