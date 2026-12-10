import { useState } from 'react';

// Проверка формы и сообщение пользователю. Текст выводится React как обычный текст (безопасно).
export function useFormSubmit() {
  const [status, setStatus] = useState({ type: '', text: '' });

  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({ type: 'error', text: 'Проверьте поля формы: есть незаполненные или некорректные значения.' });
      return;
    }

    const name = form.elements.name.value.trim();
    form.reset();
    setStatus({ type: 'success', text: `Спасибо, ${name}! Заявка отправлена (учебная имитация).` });
  };

  return [status, onSubmit];
}

export function FormStatus({ status, wide }) {
  const cls = `order-form__status${wide ? ' order-form__group--wide' : ''}${status.type ? ` order-form__status--${status.type}` : ''}`;
  return <p className={cls} role="status">{status.text}</p>;
}
