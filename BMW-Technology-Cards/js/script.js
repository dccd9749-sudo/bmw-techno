// Список файлов
const frameFiles = [
  "frame_001.webp",
  "frame_005.webp",
  "frame_006.webp",
  "frame_007.webp",
  "frame_008.webp",
  "frame_009.webp",
  "frame_010.webp",
  "frame_011.webp"
];
const totalFrames = frameFiles.length;
// Элементы показа кадров и подписей
const image = document.getElementById('sequence');
const counter = document.getElementById('counter');
const progress = document.getElementById('progress');
const hint = document.getElementById('hint');
const titleEl = document.getElementById('photo-title');
const descEl = document.getElementById('photo-desc');
const experience = document.querySelector('.experience');
// Индикаторы начальной загрузки
const preloader = document.getElementById('preloader');
const loadBar = document.getElementById('load-bar');
const loadProgress = document.getElementById('load-progress');
// Мобильное меню
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
// Переключаем меню по нажатию на кнопку
menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuBtn.classList.toggle('active');
});
// Убираем активное состояние после выбора ссылки
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuBtn.classList.remove('active');
  });
});
// 8 кадров
const frameTexts = [
  { title: "СИЛУЭТ", desc: "Безупречные пропорции и агрессивная эстетика." },
  { title: "ХАРАКТЕР", desc: "Выразительная передняя часть с легендарной решёткой." },
  { title: "ВЗГЛЯД", desc: "Интеллектуальные лазерные фары, пронзающие тьму." },
  { title: "КОКПИТ", desc: "Интерьер, созданный исключительно для водителя." },
  { title: "МОЩЬ", desc: "Аэродинамика и мощный задний диффузор." },
  { title: "СВОБОДА", desc: "Создан для идеальных дорог и серпантинов." },
  { title: "ДЕТАЛИ", desc: "Немецкая точность и внимание к каждому штриху." },
  { title: "ЛЕГЕНДА", desc: "История, которая продолжается с каждым виражом." }
];
// Загруженные изображения, число завершённых запросов и индекс кадра
const images = [];
let loadedCount = 0;
let currentFrame = -1;
// Собираем путь к файлу по его позиции в массиве
function getFrameSrc(i) {
  return `frames/${frameFiles[i]}`;
}
// Скрываем экран загрузки и показываем кадр для текущей позиции
function finishLoading() {
  preloader.classList.add('hidden');
  updateSequence();
}
// Заранее загружаем все кадры в память
function preloadImages() {
  for (let i = 0; i < totalFrames; i++) {
    const img = new Image();
    img.src = getFrameSrc(i);
    // Учитываем успешно загруженный кадр
    img.onload = () => {
      loadedCount++;
      updateProgress();
    };
    // Ошибка тоже завершает запрос, чтобы загрузка не зависла
    img.onerror = () => {
      console.warn(` Не найдена картинка: ${getFrameSrc(i)}`);
      loadedCount++;
      updateProgress();
    };
    images.push(img);
  }
}
// Отображаем процент завершённых запросов
function updateProgress() {
  const p = Math.round((loadedCount / totalFrames) * 100);
  loadBar.style.width = p + '%';
  loadProgress.textContent = p + '%';
  // Даём пользователю увидеть 100% перед скрытием индикатора
  if (loadedCount === totalFrames) {
    setTimeout(finishLoading, 300);
  }
}
// Синхронизируем кадр с прокруткой после загрузки
function updateSequence() {
  if (preloader.classList.contains('hidden') === false) return;
  // Переводим пройденную часть секции в число от 0 до 1
  const rect = experience.getBoundingClientRect();
  const scrollable = experience.offsetHeight - window.innerHeight;
  const passed = Math.min(Math.max(-rect.top, 0), scrollable);
  const amount = scrollable > 0 ? passed / scrollable : 0;
  // Выбираем индекс в пределах массива кадров
  const index = Math.min(totalFrames - 1, Math.floor(amount * (totalFrames - 0.001)));
  // Обновляем фото и подпись только при переходе к другому кадру
  if (index !== currentFrame) {
    currentFrame = index;
    // Смена фото
    image.style.opacity = 0;
    setTimeout(() => {
      image.src = images[index].src || getFrameSrc(index);
      image.style.opacity = 1;
    }, 80);
    // Смена текста
    titleEl.style.opacity = 0;
    descEl.style.opacity = 0;
    setTimeout(() => {
      titleEl.textContent = frameTexts[index].title;
      descEl.textContent = frameTexts[index].desc;
      titleEl.style.opacity = 1;
      descEl.style.opacity = 1;
    }, 200);
    // Для пользователя нумерация начинается с 01
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(totalFrames).padStart(2, '0')}`;
  }
  // Прогресс-бар
  progress.style.width = `${amount * 100}%`;
  // Текст подсказки внизу
  hint.textContent = amount > 0.98
      ? 'ИСТОРИЯ ЗАВЕРШЕНА — ПРОКРУТИ ВВЕРХ'
      : 'ПРОКРУЧИВАЙ КОЛЁСИКО МЫШИ';
}
// Планируем не более одного обновления до следующей отрисовки
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateSequence();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });
// Пересчитываем положение при изменении размера окна
window.addEventListener('resize', updateSequence);
// Запускаем предварительную загрузку
preloadImages();
// ================= ДАННЫЕ АВТОМОБИЛЕЙ =================
// Ключ каждой модели совпадает с data-model её кнопки
const bmwCars = {
  bmw4: {
    title: "BMW 4 СЕРИИ",
    image: "images/bmw4s.webp",
    description: "Спортивное купе с выразительным дизайном, динамичным характером и современными технологиями."
  },
  bmw7: {
    title: "BMW 7 СЕРИИ",
    image: "images/bmw7s.webp",
    description: "Представительский седан премиум-класса с просторным салоном и высоким уровнем комфорта."
  },
  bmwx7: {
    title: "BMW X7",
    image: "images/bmwx7.webp",
    description: "Большой внедорожник с тремя рядами сидений, просторным салоном и эффектным дизайном."
  },
  bmwix: {
    title: "BMW iX",
    image: "images/bmwix7.webp",
    description: "Электрический кроссовер с современным интерьером и инновационными технологиями."
  }
};
// ================= ПОЛУЧАЕМ ЭЛЕМЕНТЫ =================
const bmwButtons = document.querySelectorAll(".bmw-button[data-model]");
const bmwModal = document.querySelector("#bmwModal");
const bmwTitle = document.querySelector("#bmwTitle");
const bmwImage = document.querySelector("#bmwModalImage");
const bmwDescription = document.querySelector("#bmwDescription");
const bmwClose = document.querySelector(".bmw-close");
// ================= ОТКРЫТИЕ КАРТОЧКИ =================
bmwButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Находим модель по атрибуту нажатой кнопки
    const model = button.dataset.model;
    const car = bmwCars[model];
    // Заполняем общее окно данными выбранной модели
    bmwTitle.textContent = car.title;
    bmwImage.src = car.image;
    bmwImage.alt = car.title;
    bmwDescription.textContent = car.description;
    // Показываем окно поверх страницы
    bmwModal.querySelector(".order-link").dataset.model = model;
    bmwModal.showModal();
  });
});
// ================= ЗАКРЫТИЕ ПО КНОПКЕ =================
bmwClose.addEventListener("click", function () {
  bmwModal.close();
});
// ================= ЗАКРЫТИЕ ПО ФОНУ =================
bmwModal.addEventListener("click", function (event) {
  if (event.target === bmwModal) {
    bmwModal.close();
  }
});


document.addEventListener('DOMContentLoaded', () => {

    const tabSliderPanels = document.querySelectorAll('.ts__slide')

    const cards = document.querySelector('.ts__cards')

    const numbers = document.querySelector('.ts__numbers')

    if (!cards || !numbers || !tabSliderPanels.length) {
        console.log('Элементы слайдера не найдены')
        return
    }

    cards.innerHTML = ''
    numbers.innerHTML = ''

    tabSliderPanels.forEach((panel, index) => {

        const image = panel.getAttribute('data-image')

        const preview = panel.getAttribute('data-preview') || image

        if (image) {
            panel.style.backgroundImage = `url("${image}")`
            panel.style.backgroundSize = 'cover'
            panel.style.backgroundPosition = 'center'
            panel.style.backgroundRepeat = 'no-repeat'
        }

        const button = document.createElement('button')

        button.type = 'button'

        button.classList.add('tab_slider_btn')

        const title = panel.querySelector('h2').textContent
        button.setAttribute('aria-label', 'Подробнее об услуге «' + title + '»')
        button.setAttribute('aria-haspopup', 'dialog')
        button.setAttribute('aria-controls', 'service-modal')

        if (preview) {
            button.style.backgroundImage = `url("${preview}")`
            button.style.backgroundSize = 'cover'
            button.style.backgroundPosition = 'center'
            button.style.backgroundRepeat = 'no-repeat'
        }

        cards.appendChild(button)

        const number = document.createElement('button')

        number.type = 'button'

        number.setAttribute('aria-label', 'Показать услугу «' + title + '»')
        number.textContent = String(index + 1).padStart(2, '0')

        numbers.appendChild(number)

    })

    const tabSliderButtons = document.querySelectorAll('.ts__cards button')

    const tabSliderNumbers = document.querySelectorAll('.ts__numbers button')

    const hide = () => {

        tabSliderButtons.forEach((button) => {

            button.classList.remove('tab_slider_btn_active')

            button.setAttribute('aria-pressed', 'false')

        })

        tabSliderPanels.forEach((panel) => {

            panel.classList.remove('tab_slider_panel_active')

            panel.hidden = true

            panel.style.display = 'none'

        })

        tabSliderNumbers.forEach((number) => {

            number.classList.remove('tab_slider_btn_active')

            number.setAttribute('aria-pressed', 'false')

        })

    }

    const show = (i) => {

        tabSliderButtons[i].classList.add('tab_slider_btn_active')

        tabSliderButtons[i].setAttribute('aria-pressed', 'true')

        tabSliderPanels[i].classList.add('tab_slider_panel_active')

        tabSliderPanels[i].hidden = false

        tabSliderPanels[i].style.display = 'block'

        tabSliderNumbers[i].classList.add('tab_slider_btn_active')

        tabSliderNumbers[i].setAttribute('aria-pressed', 'true')

        const count = tabSliderNumbers.length

        const middle = Math.floor(count / 2)

        tabSliderNumbers.forEach((number, index) => {

            number.style.order = (index - i + middle + count) % count

        })

        tabSliderPanels[i].animate(

            [
                {
                    opacity: 0,
                    transform: 'scale(1.08)'
                },

                {
                    opacity: 1,
                    transform: 'scale(1)'
                }
            ],

            {
                duration: 700,
                easing: 'ease-out'
            }

        )

    }

    // Не запускаем анимацию повторно при клике после наведения.
    function selectSlide(index) {
        if (tabSliderButtons[index].getAttribute('aria-pressed') === 'true') return

        hide()
        show(index)
    }

    selectSlide(0)

    tabSliderButtons.forEach((button, index) => {
        // Только мышь переключает фон без нажатия.
        button.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse') selectSlide(index)
        })

        // Клик или касание выбирает слайд. Окно открывает modal.js.
        button.addEventListener('click', () => selectSlide(index))
    })

    tabSliderNumbers.forEach((number, index) => {
        number.addEventListener('click', () => selectSlide(index))
    })
})
