// Элементы формы на главной странице
const form = document.getElementById('order-form');
const modelSelect = form.elements.model;
const fields = form.querySelectorAll('input, select, textarea');
const sendButton = form.querySelector('button');
const result = document.getElementById('order-result');
const localServer = location.origin === 'http://127.0.0.1:3000';

if (!localServer) {
  sendButton.textContent = 'Проверить заявку →';
  document.getElementById('order-note').textContent =
    'Учебный режим. Форма проверит данные без отправки.';
}

// Фото и подпись берём из выбранного пункта списка.
function showCar() {
  const option = modelSelect.selectedOptions[0];
  const photo = document.getElementById('order-photo');
  photo.src = option.dataset.photo || 'images/m5.jfif';
  photo.alt = option.value ? option.textContent : 'BMW M5 Competition';
  document.getElementById('order-car').textContent = option.value ? option.textContent : 'Модельный ряд BMW';
}

function selectCar(code) {
  if (validateField('model', code)) return;
  modelSelect.value = code;
  modelSelect.dispatchEvent(new Event('input'));
  showCar();
}

modelSelect.addEventListener('change', showCar);
showCar();
selectCar(new URLSearchParams(location.search).get('model'));

// Окно M5 создаётся позже, поэтому обрабатываем клик через document.
document.addEventListener('click', (event) => {
  const link = event.target.closest('.order-link');
  if (!link) return;
  event.preventDefault();
  link.closest('dialog').close();
  selectCar(link.dataset.model);
  document.getElementById('order').scrollIntoView();
  modelSelect.focus({ preventScroll: true });
});

// Проверяем одно поле и показываем подсказку рядом с ним.
function checkField(field) {
  const message = validateField(field.name, field.value);
  document.getElementById(field.id + '-error').textContent = message;
  field.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

fields.forEach((field) => {
  field.addEventListener('blur', () => checkField(field));
  field.addEventListener('input', () => {
    result.textContent = '';
    if (field.hasAttribute('aria-invalid')) checkField(field);
  });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (sendButton.disabled) return;

  result.textContent = '';
  result.classList.remove('failed');
  let firstError = null;
  const data = {};

  // Проверяем все поля за один проход и запоминаем первую ошибку.
  fields.forEach((field) => {
    if (!checkField(field) && !firstError) firstError = field;
    data[field.name] = field.value.trim();
  });

  if (firstError) {
    firstError.focus();
    firstError.scrollIntoView({ block: 'center' });
    return;
  }

  if (!localServer) {
    result.textContent = 'Данные заполнены верно. В учебном режиме заявка не отправляется.';
    result.scrollIntoView({ block: 'nearest' });
    return;
  }

  // Пока ждём ответ, блокируем повторную отправку.
  sendButton.disabled = true;
  fields.forEach((field) => field.disabled = true);
  result.textContent = 'Отправляем заявку…';

  try {
    const response = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok || !(await response.json()).saved) {
      throw new Error('Нет подтверждения');
    }

    form.reset();
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    showCar();
    result.textContent = 'Заявка сохранена на локальном сервере.';
  } catch {
    result.classList.add('failed');
    result.textContent = 'Не удалось подтвердить отправку. Проверьте сервер. Данные остались в форме.';
  } finally {
    sendButton.disabled = false;
    fields.forEach((field) => field.disabled = false);
    result.scrollIntoView({ block: 'nearest' });
  }
});
