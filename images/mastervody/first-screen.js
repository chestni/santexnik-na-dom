import { mountGallery } from './gallery.js';
import { mountServices } from './services.js?v=6';
import { logo, animateLogo } from './logo.js';

(function mountFirstScreen() {
  const header = document.querySelector('body > header');
  const hero = document.querySelector('#top');
  if (!header || !hero) return;
  if (document.readyState !== 'complete') {
    window.addEventListener('load', mountFirstScreen, { once: true });
    return;
  }

  const phone = 'tel:+79019802510';
  const phoneIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 4q0-2 5-1l2 5-2 3 5 5 3-2 5 2q1 6-3 5Q5 18 3 4Z"/></svg>';

  header.insertAdjacentHTML('beforebegin', `
    <header class="mv-first-screen">
      <a class="mv-logo" href="#top" aria-label="МастерВоды">
        <img src="/images/mastervody/icon.svg" alt="">Мастер<span>Воды</span>
      </a>
      <nav aria-label="Разделы сайта">
        <a href="#tasks">Услуги</a>
        <a href="#how-to-call">Как вызвать мастера</a>
        <a href="#works">Фото работ</a>
      </nav>
      <a class="mv-phone" href="${phone}">${phoneIcon} +7 (901) 980-25-10</a>
    </header>
  `);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const brand = document.querySelector('.mv-logo');
    const word = brand.querySelector('span');
    word.dataset.word = word.textContent;
    word.classList.add('water');
    brand.querySelector('img').outerHTML = logo('mastervody-header', 50);
    const draw = animateLogo(brand.querySelector('svg'), 2);
    const start = performance.now() + 350;

    function fillLogo(now) {
      const time = Math.max(0, (now - start) / 2);
      draw(time);
      if (time < 1550) requestAnimationFrame(fillLogo);
      else brand.classList.add('filled');
    }

    draw(0);
    requestAnimationFrame(fillLogo);
  }

  mountServices();
  mountGallery();

  const oldFaq = document.querySelector('#works + section');
  oldFaq?.insertAdjacentHTML('beforeend', `
    <div class="mv-faq" id="plumber-faq">
      <h2>Частые вопросы о вызове сантехника</h2>
      <div class="mv-faq-list">
        <details>
          <summary>Сколько стоит вызов сантехника на дом?</summary>
          <p>Выезд и осмотр бесплатные. Цену работы назову по телефону по фото или описанию и зафиксирую её до начала. Платите после того, как всё проверим вместе.</p>
        </details>
        <details>
          <summary>Как быстро приедет мастер-сантехник?</summary>
          <p>Если нужен срочный сантехник, приеду за 45 минут. Работаю каждый день, в выходные и праздники тоже. Девять работ из десяти делаю в день заказа.</p>
        </details>
        <details>
          <summary>Чем частный сантехник лучше фирмы?</summary>
          <p>Вы звоните мастеру напрямую, без диспетчеров и наценки посредника. Кто приехал, тот и отвечает за работу по договору.</p>
        </details>
        <details>
          <summary>Какие сантехнические работы вы выполняете?</summary>
          <p>Устанавливаю и меняю унитазы, ванны, душевые кабины и стойки, раковины, мойки и смесители. Подключаю стиральные и посудомоечные машины, водонагреватели и фильтры. Развожу и опрессовываю трубы, меняю радиаторы, монтирую тёплый пол, устраняю протечки.</p>
        </details>
        <details>
          <summary>Есть гарантия на работу?</summary>
          <p>Да. Заключаю договор и выдаю гарантийный талон: гарантия до 2 лет на все работы.</p>
        </details>
      </div>
    </div>
  `);

  document.querySelector('#works')?.insertAdjacentHTML('beforebegin', `
    <section class="mv-before-photos mv-reasons" id="why-plumber">
      <h2>Почему выбирают частного сантехника</h2>
      <ul>
        <li><span class="mv-reason-icon mv-reason-direct" aria-hidden="true"></span><h3>Без посредников</h3><p>Звоните мне напрямую. Никаких диспетчеров и наценки фирмы.</p></li>
        <li><span class="mv-reason-icon mv-reason-urgent" aria-hidden="true"></span><h3>Срочный выезд</h3><p>Приеду в течение часа. Девять работ из десяти делаю в день заказа.</p></li>
        <li><span class="mv-reason-icon mv-reason-guarantee" aria-hidden="true"></span><h3>Гарантия до 2 лет</h3><p>Заключаю договор и отвечаю за работу, а не только за детали.</p></li>
        <li><span class="mv-reason-icon mv-reason-calendar" aria-hidden="true"></span><h3>Без выходных</h3><p>Работаю каждый день, в выходные и праздники тоже.</p></li>
      </ul>
    </section>
    <section class="mv-before-photos mv-call-steps" id="how-to-call">
      <h2>Как вызвать сантехника на дом</h2>
      <ol>
        <li><h3>Звоните</h3><p>Расскажите, что случилось или что нужно установить. Назову примерную цену сразу.</p></li>
        <li><h3>Приезжаю</h3><p>В удобное время или срочно. Осмотрю и назову точную стоимость до начала работ.</p></li>
        <li><h3>Делаю</h3><p>Работаю аккуратно, со своим инструментом. Убираю за собой.</p></li>
        <li><h3>Оплата после</h3><p>Проверяем вместе, вы платите. Оставляю договор и гарантию.</p></li>
      </ol>
    </section>
  `);

  hero.insertAdjacentHTML('afterbegin', `
    <div class="mv-hero">
      <img class="mv-portrait" src="/images/mastervody/master.webp" alt="Мастер-сантехник Сергей Орлов" fetchpriority="high">
      <div class="mv-copy">
        <span class="mv-status">На связи без выходных</span>
        <h1>Сантехник на дом<br><span>17 видов работ</span><br>одним звонком</h1>
        <p>Я Сергей Орлов. Установлю сантехнику, подключу технику или устраню течь. Звоните напрямую, без посредников.</p>
        <div class="mv-actions">
          <a href="${phone}">${phoneIcon} Позвонить мастеру</a>
          <a href="#tasks">Все услуги ↓</a>
        </div>
      </div>
      <a class="mv-signature" href="${phone}" aria-label="Позвонить мастеру">
        <span class="mv-ring">${phoneIcon}</span>
        <span><span class="mv-status">Я на связи</span><strong>Отвечаю сам</strong>Выезд бесплатно</span>
      </a>
    </div>
    <ul class="mv-benefits" aria-label="Преимущества">
      <li><span class="mv-reason-icon mv-benefit-van" aria-hidden="true"></span><span>Бесплатный выезд<small>Осмотр тоже бесплатно</small></span></li>
      <li><span class="mv-reason-icon mv-reason-urgent" aria-hidden="true"></span><span>Срочный вызов<small>Выезжаю и в выходные</small></span></li>
      <li><span class="mv-reason-icon mv-reason-guarantee" aria-hidden="true"></span><span>Гарантия до 2 лет<small>Работаю по договору</small></span></li>
      <li><span class="mv-reason-icon mv-benefit-wallet" aria-hidden="true"></span><span>Без предоплаты<small>Расчёт после проверки</small></span></li>
    </ul>
  `);
})();
