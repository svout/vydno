// Preview only: case tabs and the brief on the contact page.
const set = (k, v) => document.querySelectorAll(`[data-bind="${k}"]`).forEach((e) => { e.textContent = v; });
const show = (k, on) => document.querySelectorAll(`[data-if="${k}"]`).forEach((e) => { e.hidden = !on; });

const cases = [
  {
    "name": "Магазин меблів",
    "tags": "Next.js / Оплата / Доставка",
    "text": "Стіл купують не за фото, а за розміром. Тому габарити, доставка і ціна видно без жодного кліку."
  },
  {
    "name": "Сайт клініки",
    "tags": "Webflow / Онлайн-запис",
    "text": "Телефон реєстратури зайнятий зранку. Вільний час лікаря видно одразу, запис без дзвінка."
  },
  {
    "name": "Застосунок кав’ярні",
    "tags": "React Native / iOS / Android",
    "text": "Постійний гість бере те саме. Одна кнопка повторює замовлення, штампи рахуються самі."
  }
];
const tabs = [...document.querySelectorAll('[data-tab]')];
const pick = (i) => {
  tabs.forEach((t, k) => { t.setAttribute('aria-pressed', String(k === i)); show('t' + k, k === i); });
  Object.entries(cases[i]).forEach(([k, v]) => set(k, v));
};
if (tabs.length) { tabs.forEach((t, i) => t.addEventListener('click', () => pick(i))); pick(0); }

const form = document.querySelector('form');
if (form) {
  const read = () => {
    const f = new FormData(form);
    set('n', f.get('name') || '[ваше ім’я]');
    set('a', f.get('stage') || 'ще не обрано');
    set('b', f.getAll('need').join(', ') || 'ще не обрано');
    set('c', f.get('time') || 'ще не обрано');
    show('open', true); show('sent', false);
  };
  form.addEventListener('input', read);
  // TODO: send the brief to email, Telegram or a CRM. Right now nothing is sent.
  form.addEventListener('submit', (e) => { e.preventDefault(); show('open', false); show('sent', true); });
  read();
}
