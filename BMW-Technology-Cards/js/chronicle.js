// Только для history.html
(() => {
  const byId = id => document.getElementById(id);
  document.querySelector('a[href="history.html"]').setAttribute('aria-current', 'page');

  // Ручное переключение фотографий и свайп на телефоне.
  const photos = [
    ['006', byId('photo').alt],
    ['001', 'BMW M4 на ночной улице, вид сбоку'],
    ['009', 'BMW M4, вид сзади'],
    ['010', 'Руль и приборная панель BMW M4']
  ];
  let current = 0;

  function switchPhoto(step) {
    current = (current + step + photos.length) % photos.length;
    const [frame, description] = photos[current];
    byId('photo').src = 'frames/frame_' + frame + '.webp';
    byId('photo').alt = description;
    byId('caption').textContent = 'BMW M4  /  0' + (current + 1) + ' — 04';
  }

  byId('prev').onclick = () => switchPhoto(-1);
  byId('next').onclick = () => switchPhoto(1);
  const cover = document.querySelector('.cover');
  let start;
  cover.ontouchstart = event => start = event.touches[0];
  cover.ontouchend = event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) switchPhoto(dx < 0 ? 1 : -1);
    start = null;
  };

  // Каждая запись содержит год, заголовок и текст главы.
  const events = [
    [1916, byId('event-title').textContent, byId('story').textContent],
    [1923, 'Первый мотоцикл BMW', 'На Берлинском автосалоне BMW показала R 32. До этого компания поставляла моторы другим производителям. Инженер Макс Фриц разместил цилиндры оппозитного двигателя по бокам рамы, где их охлаждал встречный поток воздуха. Крутящий момент на заднее колесо передавал карданный вал.'],
    [1928, 'Переход к автомобилям', 'Вместе с заводом в Айзенахе BMW приобрела производство малолитражки Dixi, которую выпускали по лицензии Austin. В 1929 году с конвейера в Берлине сошёл первый автомобиль под маркой BMW — 3/15 PS. В 1932 году компания представила собственную разработку, модель 3/20 PS.'],
    [1961, 'Neue Klasse и BMW 1500', 'На выставке во Франкфурте BMW представила четырёхдверный седан 1500. Он занял место между крошечной Isetta и дорогими большими седанами. Вместительный салон и спортивная управляемость стали отличительными чертами целого семейства Neue Klasse.'],
    [1972, 'Рождение BMW Motorsport', 'В мае BMW создала подразделение Motorsport GmbH. Одной из первых задач команды стала подготовка облегчённого купе 3.0 CSL к кузовным гонкам. Впоследствии буква M появилась и на дорожных моделях.'],
    [1985, 'Спортивный седан M5', 'Первый M5 с индексом E28 собирали вручную. Под капотом сдержанного на вид седана стояла рядная «шестёрка», созданная на основе двигателя среднемоторного BMW M1. С механической коробкой передач автомобиль набирал 100 км/ч за 6,5 секунды.'],
    [2014, 'У купе появилось имя M4', 'В Детройте BMW показала седан M3 и купе M4. До этого обе версии носили имя M3. Первое купе M4 получило индекс F82, трёхлитровую рядную «шестёрку» с двумя турбокомпрессорами и крышу из углепластика. Мощность базовой версии составляла 431 л. с.'],
    [2024, 'Первый гибридный M5', 'В седьмом поколении M5 двигатель V8 работает вместе с электромотором, встроенным в восьмиступенчатую коробку передач. Батарею можно зарядить от розетки, а короткие поездки совершать на электротяге. На премьере суммарная мощность системы составила 727 л. с.']
  ];

  for (const [year, title, story] of events) {
    const button = document.createElement('button');
    button.textContent = year;
    button.setAttribute('aria-pressed', year === 1916);
    button.onclick = () => {
      byId('years').querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', false);
      button.setAttribute('aria-pressed', true);
      byId('year').textContent = year;
      byId('event-title').textContent = title;
      byId('story').textContent = story;
    };
    byId('years').append(button);
  }

  // Кузов, год дебюта, мотор, лошадиные силы, Н·м, секунды до 100 км/ч.
  const models = [
    ['E28', 1985, 'R6', 286, 340, 6.5],
    ['E34', 1988, 'R6', 315, 360, 6.3],
    ['E39', 1998, 'V8', 400, 500, 5.3],
    ['E60', 2005, 'V10', 507, 520, 4.7],
    ['F10', 2011, 'V8 битурбо', 560, 680, 4.3],
    ['F90 Competition', 2017, 'V8 битурбо', 625, 750, 3.3],
    ['G90', 2024, 'V8 + электромотор', 727, 1000, 3.5]
  ];
  const selectors = [byId('first'), byId('second')];
  const format = value => value.toLocaleString('ru-RU');

  function compare() {
    const [a, b] = selectors.map(select => models[select.selectedIndex]);
    selectors.forEach((select, index) => {
      for (const option of select.options) {
        option.disabled = option.index === selectors[1 - index].selectedIndex;
      }
    });
    const rows = ['Дебют', 'Двигатель', 'Мощность, л. с.', 'Момент, Н·м', '0–100 км/ч, с'];
    byId('results').innerHTML = rows.map((name, i) => {
      const key = i + 1;
      return `<div class="metric">
        <span>${format(a[key])}</span>
        <small>${name}</small>
        <span>${format(b[key])}</span>
      </div>`;
    }).join('');
    const power = Math.abs(a[3] - b[3]);
    const seconds = Math.abs(a[5] - b[5]);
    const stronger = a[3] > b[3] ? a : b;
    const faster = a[5] < b[5] ? a : b;
    const summary = document.createElement('p');
    summary.textContent = `${stronger[0]} мощнее на ${power} л. с. ${faster[0]} разгоняется до 100 км/ч на ${format(seconds)} с быстрее.`;
    byId('results').append(summary);
  }

  selectors.forEach(select => {
    models.forEach(([name]) => select.add(new Option(name)));
    select.onchange = compare;
  });
  selectors[1].selectedIndex = models.length - 1;
  compare();
})();
