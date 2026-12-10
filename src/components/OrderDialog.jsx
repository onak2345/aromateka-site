import { useEffect, useRef } from 'react';
import { FormStatus, useFormSubmit } from './useFormSubmit.jsx';

// Модальное окно заявки на нативном <dialog>
export function OrderDialog({ product, onClose }) {
  const ref = useRef(null);
  const [status, onSubmit] = useFormSubmit();

  useEffect(() => {
    const dialog = ref.current;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  return (
    <dialog className="order-dialog" ref={ref} aria-labelledby="order-dialog-title" onClose={onClose}>
      <div className="order-dialog__header">
        <h2 className="order-dialog__title" id="order-dialog-title">Заявка на товар</h2>
        <button className="order-dialog__close" type="button" aria-label="Закрыть окно" onClick={() => ref.current.close()}><span aria-hidden="true">×</span></button>
      </div>
      <form className="order-form" action="#" onSubmit={onSubmit} key={product ? product.id : 'none'}>
        <input type="hidden" name="product" value={product ? product.title : ''} />
        <p className="order-form__note order-form__group--wide">Товар: <strong className="order-dialog__product">{product ? product.title : 'не выбран'}</strong>. Поля со звёздочкой обязательны.</p>
        <div className="order-form__group">
          <label className="order-form__label" htmlFor="dialog-name">Имя *</label>
          <input className="order-form__input" id="dialog-name" name="name" type="text" autoComplete="name" required minLength={2} />
        </div>
        <div className="order-form__group">
          <label className="order-form__label" htmlFor="dialog-email">E-mail *</label>
          <input className="order-form__input" id="dialog-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="order-form__group">
          <label className="order-form__label" htmlFor="dialog-phone">Телефон</label>
          <input className="order-form__input" id="dialog-phone" name="phone" type="tel" autoComplete="tel" pattern="[0-9 +\-]{7,}" title="Не менее 7 символов: цифры, пробел, + и дефис" />
        </div>
        <div className="order-form__group">
          <label className="order-form__label" htmlFor="dialog-date">Желаемая дата</label>
          <input className="order-form__input" id="dialog-date" name="date" type="date" />
        </div>
        <div className="order-form__group order-form__group--wide">
          <label className="order-form__label" htmlFor="dialog-comment">Комментарий</label>
          <textarea className="order-form__textarea" id="dialog-comment" name="comment" maxLength={500}></textarea>
        </div>
        <div className="order-form__group order-form__group--wide order-form__group--check">
          <input id="dialog-agree" name="agree" type="checkbox" required />
          <label htmlFor="dialog-agree">Согласен на обработку персональных данных *</label>
        </div>
        <FormStatus status={status} wide />
        <div className="order-form__group order-form__group--wide">
          <button className="button" type="submit">Отправить заявку</button>
        </div>
      </form>
    </dialog>
  );
}
