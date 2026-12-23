// Функция возвращает текст ошибки или пустую строку, если всё верно.
function validateField(name, value) {
  if (typeof value !== 'string') return 'Проверьте формат данных.';
  const text = value.trim();

  if (name === 'comment') {
    return text.length > 500 ? 'Сократите комментарий до 500 символов.' : '';
  }

  if (!text) {
    return name === 'model' ? 'Выберите модель BMW.' : 'Заполните это поле.';
  }

  if (name === 'model') {
    const models = ['bmw4', 'bmw7', 'bmwx7', 'bmwix', 'm5'];
    if (!models.includes(text)) return 'Выберите модель из списка.';
  }

  if (name === 'firstName' || name === 'lastName') {
    if (text.length < 2 || text.length > 60) return 'Допустимо от 2 до 60 символов.';
    // Поддерживаем кыргызские, русские и латинские буквы.
    if (!/^\p{L}+(?:[ ’'-]\p{L}+)*$/u.test(text)) {
      return 'Используйте буквы, пробел, дефис или апостроф.';
    }
  }

  if (name === 'phone') {
    // После +996 или 0 должно быть 9 цифр. Пробелы и дефисы допустимы между цифрами.
    const phone = text.replace(/[ -]/g, '');
    if (!/^\+?\d+(?:[ -]\d+)*$/.test(text) || !/^(?:\+996|0)[1-9]\d{8}$/.test(phone)) {
      return 'Пример номера — +996 555 123 456 или 0555 123 456.';
    }
  }

  if (name === 'email') {
    const pattern = /^[a-z0-9_%+'-]+(?:\.[a-z0-9_%+'-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i;
    if (text.length > 254 || !pattern.test(text)) return 'Пример адреса — name@example.com.';
  }

  return '';
}

// Сервер использует тот же набор правил.
if (typeof module !== 'undefined') module.exports = validateField;
