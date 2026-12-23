// Карточки уже находятся в HTML. Берём текст и фото прямо из них.
const cards = Array.from(document.querySelectorAll('.tiles article'));
const filters = document.querySelectorAll('.filters button');
const reader = document.querySelector('dialog');
let visibleCards = cards;
let currentCard;

document.querySelector('a[href="technology.html"]').setAttribute('aria-current', 'page');
document.querySelector('.tools').hidden = false;

// Перестраиваем сетку без перезагрузки страницы.
function filterCards(button) {
  const topic = button.dataset.filter;

  filters.forEach(item => {
    item.setAttribute('aria-pressed', item === button);
  });

  cards.forEach(card => {
    card.hidden = topic !== 'all' && card.dataset.topic !== topic;
  });

  visibleCards = cards.filter(card => !card.hidden);
  document.querySelector('.tiles').classList.toggle('filtered', topic !== 'all');
  document.querySelector('#counter').textContent = 'Показано ' + visibleCards.length + ' из ' + cards.length;
}

filters.forEach(button => {
  button.addEventListener('click', () => filterCards(button));
});
filterCards(filters[0]);

// Открываем полный ответ. Кнопка «Далее» учитывает выбранный фильтр.
function showCard(card) {
  currentCard = card;
  const image = card.querySelector('img');
  const photo = reader.querySelector('#photo');
  photo.src = image.src;
  photo.alt = image.alt;
  reader.querySelector('#topic').textContent = card.querySelector('.label').textContent;
  reader.querySelector('#tech-title').textContent = card.querySelector('strong').textContent;
  reader.querySelector('#text').replaceChildren(card.querySelector('.answer').cloneNode(true));

  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
  reader.querySelector('.close').focus({ preventScroll: true });
}

if (typeof reader.showModal === 'function') {
  cards.forEach(card => {
    const summary = card.querySelector('summary');
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.addEventListener('click', event => {
      event.preventDefault();
      showCard(card);
    });
  });
}

reader.querySelector('#next').addEventListener('click', () => {
  const index = visibleCards.indexOf(currentCard);
  const nextIndex = (index + 1) % visibleCards.length;
  showCard(visibleCards[nextIndex]);
});

// Escape работает у dialog по умолчанию.
reader.querySelector('.close').addEventListener('click', () => reader.close());
reader.addEventListener('click', event => {
  if (event.target === reader) reader.close();
});
