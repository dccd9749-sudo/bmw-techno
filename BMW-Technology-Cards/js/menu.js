// тег <header>
const header = document.querySelector('header');
console.log("Шапка найдена:", header);
// Создаём одинаковую шапку для всех страниц
const generateHeader = () => {
  // Если на странице нет шапки, выходим из функции
  if (!header) return;
  // тег <header>
  header.innerHTML = `
   <a class="brand" href="index.html">
    <img src="images/logo.webp" alt="BMW" class="logo">
   </a>
    
    <nav class="nav-links" id="nav-links" aria-label="Основная навигация">
      <a href="index.html">ГЛАВНАЯ</a>
      <a href="history.html">ИСТОРИЯ</a>
      <a href="catalog.html">КАТАЛОГ</a>
      <a href="technology.html">ТЕХНОЛОГИИ</a>
      <a href="${/(history|catalog|technology)[.]html$/.test(location.pathname) ? "index.html" : ""}#about">О ПРОЕКТЕ</a>
      <a class="order-nav" href="${/(history|catalog|technology)[.]html$/.test(location.pathname) ? "index.html" : ""}#order">ЗАЯВКА</a>
    </nav>

    <button class="menu-btn" id="menu-btn" aria-label="Открыть меню">
      <span class="menu-text">МЕНЮ</span>
      <div class="burger-icon"><span></span><span></span></div>
    </button>
  `;
  // Подключаем события после вставки разметки
  initMobileMenu();
};
// Находим кнопку и ссылки в новой шапке
const initMobileMenu = () => {
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    // Одновременно переключаем видимость меню и вид значка
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuBtn.classList.toggle('active');
    });
    // Закрываем меню после выбора ссылки
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('active');
      });
    });
  }
};
// Запуск
generateHeader();
