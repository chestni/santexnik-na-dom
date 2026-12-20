const services=[
['toilet','Унитазы','Установка унитаза','Замена унитаза','Ремонт и демонтаж'],
['bath','Ванны','Установка ванны','Монтаж экрана под ванну','Демонтаж чугунной ванны'],
['shower','Душевые кабины','Установка душевой кабины','Сборка кабины','Замена кабины'],
['shower-rack','Душевые стойки','Установка стойки','Монтаж тропического душа','Ремонт стойки'],
['hygienic-shower','Гигиенический душ','Установка душа','Замена душа','Ремонт душа'],
['sink','Раковины','Установка раковины','Замена раковины','Врезка в столешницу'],
['mixer','Смесители','Установка смесителя','Замена смесителя','Ремонт смесителя'],
['kitchen-sink','Кухонные мойки','Установка мойки','Замена мойки','Врезка в столешницу'],
['washer','Стиральные машины','Установка машины','Подключение машины','Установка сушильной машины'],
['dishwasher','Посудомоечные машины','Установка машины','Подключение машины','Демонтаж машины'],
['water-heater','Водонагреватели','Установка водонагревателя','Подключение бойлера','Демонтаж водонагревателя'],
['filter','Фильтры для воды','Установка фильтра под мойку','Замена фильтров','Ремонт фильтра'],
['pipes','Трубы','Разводка труб','Замена труб водоснабжения','Замена труб отопления'],
['pipe-pressing','Опрессовка','Опрессовка отопления','Опрессовка водоснабжения','Опрессовка тёплого пола'],
['leaks','Протечки','Устранение течи трубы','Ремонт течи батареи и унитаза','Устранение течи тёплого пола'],
['radiator','Радиаторы отопления','Установка радиаторов','Замена радиаторов','Ремонт и демонтаж'],
['heated-floor','Тёплый пол','Монтаж водяного пола','Электрический тёплый пол','Инфракрасный тёплый пол']
]

const labels = ['Все услуги', 'Ванная и туалет', 'Кухня и техника', 'Трубы и отопление'];

export function mountServices() {
  const section = document.querySelector('#tasks');
  if (!section) return;

  section.insertAdjacentHTML('beforeend', `
    <div class="mv-service-content">
      <h2>Мои услуги</h2>
      <div class="mv-filters" role="group" aria-label="Категории услуг"></div>
      <div class="mv-service-grid"></div>
    </div>
  `);

  const filters = section.querySelector('.mv-filters');
  const grid = section.querySelector('.mv-service-grid');

  function showCategory(index) {
    for (const [position, button] of Array.from(filters.children).entries()) {
      button.setAttribute('aria-pressed', String(position === index));
    }

    const visibleServices = index ? services.slice((index - 1) * 6, index * 6) : services;
    grid.innerHTML = visibleServices.map(([icon, title, ...items]) => `
      <div class="mv-service-card">
        <h3><img src="/images/mastervody/services/${icon}.webp" width="68" height="68" alt="">${title}</h3>
        <ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
    `).join('');

    if (index === 0 || index === 3) {
      grid.insertAdjacentHTML('beforeend', `
        <details class="mv-service-card mv-service-call">
          <summary>
            <img class="mv-handset" src="/images/mastervody/handset.webp" alt="" width="90" height="90">
            <span class="mv-call-title">Не нашли свою услугу?</span>
            <span class="mv-call-copy">Расскажите, что случилось. Подскажу, как решить проблему.</span>
            <span class="mv-call-action">Показать номер <span aria-hidden="true">→</span></span>
            <span class="mv-close-number">Скрыть номер</span>
          </summary>
          <a class="mv-call-number" href="tel:+79016206458">+7 (901) 620-64-58 <span aria-hidden="true">↗</span></a>
        </details>
      `);
    }
  }

  for (const [index, label] of labels.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => showCategory(index));
    filters.append(button);
  }

  showCategory(0);
}
