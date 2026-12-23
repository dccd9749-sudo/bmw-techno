// Идентификаторы совпадают со значениями поля model на главной.
(() => {
  const cars = [
    {
      id: 'bmw4', name: 'BMW 4 серии', version: '420i Coupé', type: 'Купе',
      image: 'images/bmw4s.webp', fuel: 'Бензин', drive: 'Задний',
      engine: '2,0 л · 4 цилиндра', hp: 184, torque: 300, time: 7.5,
      text: 'Двухдверное купе с низкой посадкой. Передние колёса отвечают за поворот, задние передают тягу на дорогу. Для поездок вдвоём здесь больше простора, чем для пассажиров второго ряда.',
      source: 'global/article/attachment/T0308584EN/470438#page=2'
    },
    {
      id: 'bmw7', name: 'BMW 7 серии', version: '740d xDrive', type: 'Седан',
      image: 'images/bmw7s.webp', fuel: 'Дизель', drive: 'Полный',
      engine: '3,0 л · 6 цилиндров · 48 В', hp: 300, torque: 670, time: 5.8,
      text: 'Представительский седан с просторным вторым рядом. Рядный дизель работает в паре с 48-вольтовым стартер-генератором, который помогает при разгоне. Мощность и момент указаны для всей системы.',
      source: 'global/article/attachment/T0380173EN/568611#page=8'
    },
    {
      id: 'bmwx7', name: 'BMW X7', version: 'X7 xDrive40i', type: 'Кроссовер',
      image: 'images/bmwx7.webp', fuel: 'Бензин', drive: 'Полный',
      engine: '3,0 л · 6 цилиндров · 48 В', hp: 380, torque: 540, time: 5.8,
      text: 'Три ряда сидений позволяют взять в дорогу большую компанию. Если важнее багаж, задние сиденья можно сложить. Бензиновой «шестёрке» помогает электромотор. Указаны суммарные показатели системы.',
      source: 'global/article/attachment/T0378353EN/555266#page=2'
    },
    {
      id: 'bmwix', name: 'BMW iX', version: 'iX xDrive50', type: 'Кроссовер',
      image: 'images/bmwix7.webp', fuel: 'Электро', drive: 'Полный',
      engine: 'Два электромотора', hp: 523, torque: 765, time: 4.6,
      text: 'По одному электромотору на каждой оси. При замедлении система рекуперации возвращает часть энергии в батарею. Перед дальней поездкой стоит заранее выбрать станции зарядки по маршруту.',
      source: 'global/article/attachment/T0333569EN/513674#page=3'
    },
    {
      id: 'm5', name: 'BMW M5', version: 'M5 Competition · F90', type: 'Седан',
      image: 'M5-Fit/images/m5.webp', fuel: 'Бензин', drive: 'Полный',
      engine: '4,4 л · V8 битурбо', hp: 625, torque: 750, time: 3.3,
      text: 'Самый быстрый в этой подборке по разгону до 100 км/ч. В кузове четырёхдверного седана сочетаются двигатель V8, полный привод M xDrive и спортивная подвеска Competition.',
      source: 'asia/article/attachment/T0328689EN/475295#page=9'
    }
  ];

  const el = id => document.getElementById(id);
  const modal = el('window');
  const find = id => cars.find(car => car.id === id);
  const order = car => 'index.html?model=' + car.id + '#order';
  const seconds = car => car.time.toLocaleString('ru-RU') + ' с';
  const icon = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  document.querySelector('a[href="catalog.html"]').setAttribute('aria-current', 'page');

  // Если хранилище запрещено браузером, выбор действует до перезагрузки.
  function read(key) {
    try {
      const data = JSON.parse(localStorage.getItem('bmw.' + key));
      if (Array.isArray(data)) return new Set(data.filter(find));
    } catch {}
    return new Set();
  }

  const favorites = read('favorites');
  const selected = read('compare');
  let type = '';
  let onlyFavorites = false;
  let timer;

  function notify(text) {
    el('toast').textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => el('toast').textContent = '', 2600);
  }

  function toggle(set, id) {
    if (set === selected && set.size >= 3 && !set.has(id)) {
      notify('Можно сравнить до трёх моделей. Снимите один из флажков.');
      return false;
    }
    if (set.has(id)) set.delete(id);
    else set.add(id);
    try {
      const key = set === favorites ? 'favorites' : 'compare';
      localStorage.setItem('bmw.' + key, JSON.stringify([...set]));
    } catch {}
    return true;
  }

  // Разметка создаётся только из локального списка автомобилей.
  function card(car) {
    return `<article data-id="${car.id}">
      <div class="picture">
        <button class="open" aria-label="Подробнее о ${car.name}" aria-haspopup="dialog">
          <img src="${car.image}" alt="${car.name}">
        </button>
        <button class="save" aria-label="Избранное — ${car.name}" aria-pressed="${favorites.has(car.id)}">${icon('heart')}</button>
      </div>
      <div class="body">
        <div class="kind">${car.type} &nbsp; / &nbsp; ${car.fuel}</div>
        <h2>${car.name}</h2>
        <div class="version">${car.version}</div>
        <div class="stats">
          <div>${car.hp} л. с.<small>Мощность</small></div>
          <div>${seconds(car)}<small>0–100 км/ч</small></div>
          <div>${car.drive}<small>Привод</small></div>
        </div>
        <div class="bottom">
          <label><input type="checkbox" ${selected.has(car.id) ? 'checked' : ''}>Сравнить</label>
          <button class="more" aria-haspopup="dialog">Подробнее <span>↗</span></button>
        </div>
      </div>
    </article>`;
  }

  function updateCounts() {
    el('saved').textContent = favorites.size;
    el('total').textContent = selected.size;
  }

  const normalize = value => value.toLowerCase().replace(/бмв/g,'bmw').replace(/х/g,'x').replace(/м/g,'m').replace(/\s/g,'');

  function render() {
    const query = normalize(el('query').value);
    const list = cars.filter(car => {
      const keywords = [car.name, car.version, car.fuel, car.type, car.drive].join(' ');
      return (!onlyFavorites || favorites.has(car.id))
        && (!type || type === car.type)
        && normalize(keywords).includes(query);
    });
    const sort = el('sort').value;
    if (sort === 'hp') list.sort((a,b) => b.hp - a.hp);
    if (sort === 'time') list.sort((a,b) => a.time - b.time);
    if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name, 'ru'));
    el('favorites').setAttribute('aria-pressed', onlyFavorites);
    el('reset').hidden = !(query || type || onlyFavorites || sort !== 'default');
    el('count').textContent = (onlyFavorites ? 'В избранном' : 'Показано') + ' · ' + list.length + ' из ' + cars.length;
    el('grid').innerHTML = list.map(card).join('') ||
      '<p class="empty">' + (onlyFavorites && !favorites.size ? 'В избранном пока пусто. Нажмите на сердечко на фото автомобиля.' : 'Подходящих моделей нет. Сбросьте фильтры или измените запрос.') + '</p>';
    updateCounts();
  }

  function filter(button) {
    for (const item of el('types').children) item.setAttribute('aria-pressed', item === button);
    type = button === el('types').firstElementChild ? '' : button.textContent;
    render();
  }

  el('types').onclick = event => {
    if (event.target.matches('button')) filter(event.target);
  };
  el('query').oninput = render;
  el('sort').onchange = render;
  el('favorites').onclick = () => {
    onlyFavorites = !onlyFavorites;
    render();
  };
  el('reset').onclick = () => {
    el('query').value = '';
    el('sort').value = 'default';
    onlyFavorites = false;
    filter(el('types').firstElementChild);
  };

  // Одинаковые единицы измерения в карточке и таблице.
  const specs = [
    ['Кузов', car => car.type],
    ['Двигатель', car => car.engine],
    ['Топливо', car => car.fuel === 'Электро' ? 'Электричество' : car.fuel],
    ['Привод', car => car.drive],
    ['Мощность', car => car.hp + ' л. с.'],
    ['Крутящий момент', car => car.torque + ' Н·м'],
    ['0–100 км/ч', seconds]
  ];

  function show(html) {
    el('content').innerHTML = html;
    modal.showModal();
    modal.scrollTop = 0;
  }

  function details(car) {
    show(`<div class="detail">
      <img src="${car.image}" alt="${car.name}">
      <div class="info">
        <div class="kind">${car.version}</div>
        <h2 id="title">${car.name}</h2>
        <p>${car.text}</p>
        <dl>${specs.map(([name,value]) => `<div><dt>${name}</dt><dd>${value(car)}</dd></div>`).join('')}</dl>
        <a class="apply" href="${order(car)}">Оставить заявку →</a>
        <a class="source" target="_blank" rel="noopener" href="https://www.press.bmwgroup.com/${car.source}">Спецификация BMW ↗</a>
        ${car.id === 'm5' ? '<a class="source" href="M5-Fit/m5.html">Обзор M5 →</a>' : ''}
      </div>
    </div>`);
  }

  el('grid').onclick = event => {
    const article = event.target.closest('article');
    if (!article) return;
    const id = article.dataset.id;
    const heart = event.target.closest('.save');
    if (heart) {
      toggle(favorites, id);
      heart.setAttribute('aria-pressed', favorites.has(id));
      updateCounts();
      if (onlyFavorites) render();
    }
    if (event.target.closest('.open,.more')) details(find(id));
  };

  el('grid').onchange = event => {
    const id = event.target.closest('article').dataset.id;
    toggle(selected, id);
    event.target.checked = selected.has(id);
    updateCounts();
  };

  // Модели для сравнения можно менять прямо в окне.
  function table() {
    const list = [...selected].map(find);
    const target = el('table');
    if (list.length < 2) {
      target.textContent = 'Выберите две или три модели для сравнения.';
      return;
    }
    target.innerHTML = `<table>
      <thead><tr><th>Параметр</th>${list.map(car => `<th><img src="${car.image}" alt="">${car.name}<small>${car.version}</small></th>`).join('')}</tr></thead>
      <tbody>${specs.map(([name,value]) => `<tr><th scope="row">${name}</th>${list.map(car => `<td>${value(car)}</td>`).join('')}</tr>`).join('')}
      <tr><th>Заявка</th>${list.map(car => `<td><a href="${order(car)}">Выбрать →</a></td>`).join('')}</tr></tbody>
    </table>`;
  }

  el('compare').onclick = () => {
    show(`<div class="compare">
      <h2 id="title">Сравнение моделей</h2>
      <div id="picker">${cars.map(car => `<label><input type="checkbox" value="${car.id}" ${selected.has(car.id) ? 'checked' : ''}>${car.name}</label>`).join('')}</div>
      <div id="table" tabindex="0"></div>
    </div>`);
    function refresh() {
      for (const box of el('picker').querySelectorAll('input')) {
        box.disabled = !box.checked && selected.size >= 3;
      }
      table();
    }
    el('picker').onchange = event => {
      toggle(selected, event.target.value);
      refresh();
      render();
    };
    refresh();
  };
  modal.querySelector('.close').onclick = () => modal.close();
  modal.onclick = event => {
    if (event.target === modal) modal.close();
  };
  render();
})();
