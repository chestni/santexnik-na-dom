/* Local homepage enhancement for the developer supplied static export.
 * Keep out/ intact: its sources were not supplied with the last deployment.
 */
(() => {
  if (location.pathname !== '/') return;
  const style = document.createElement('style');
  style.textContent = `
    #top.reference-hero {display:grid;grid-template-columns:minmax(0,.91fr) minmax(0,1fr);gap:48px;align-items:center}
    .reference-hero h1 {font-size:38px;line-height:1.16;letter-spacing:-.7px}
    .reference-hero h1 span {display:block}
    .reference-services {list-style:none;padding:0;margin:20px 0 0;display:grid;gap:12px}
    .reference-services li {display:flex;align-items:center;gap:12px}
    .reference-services img {width:44px;height:44px;object-fit:contain;flex-shrink:0}
    .reference-services strong {display:block;font-size:18px;line-height:1.25;color:#555}
    .reference-services small {display:block;font-size:14px;line-height:1.4;color:#737373}
    .reference-photos {display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .reference-photos img {width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;object-position:right center;border-radius:20px}
    .reference-hero .reference-call {margin-top:16px;padding:20px;gap:16px}
    .reference-hero .reference-call p {font-size:16px}
    .reference-hero .reference-call a {font-size:16px;padding-left:28px;padding-right:28px}
    @media(max-width:767px){#top.reference-hero{grid-template-columns:1fr;gap:24px}.reference-hero h1{font-size:30px}.reference-services strong{font-size:17px}.reference-services small{font-size:13px}.reference-hero .reference-call{padding:16px}.reference-photos img{border-radius:16px}}
  `;
  document.head.append(style);
  function apply() {
    const hero = document.querySelector('#top');
    if (!hero || hero.classList.contains('reference-hero')) return;
    const heading = hero.querySelector('h1');
    const list = hero.querySelector('ul');
    const photo = hero.querySelector('img[src*="vskrytie-dveri-master"]');
    if (!heading || !list || !photo) return;
    hero.classList.add('reference-hero');
    const city = heading.querySelector('span')?.textContent || 'в СПб и Ленобласти';
    heading.replaceChildren(document.createTextNode('Вскрытие дверей и автомобилей, ремонт и замена замков '));
    const region = document.createElement('span');
    region.className = 'text-brand-ink';
    region.textContent = city;
    heading.append(region);
    list.className = 'reference-services';
    list.innerHTML = [
      ['metal-door', 'Вскрытие дверей', 'Квартира, дом, гараж'],
      ['sports-car', 'Вскрытие автомобилей', 'Салон, багажник, капот'],
      ['lock-repair', 'Ремонт замков', 'Заклинил, сломался, заедает'],
      ['lock-cylinder', 'Замена замков', 'Личинка или замок целиком'],
    ].map(([icon, title, text]) => `<li><img src="/images/landing/icons/${icon}.webp" alt="" width="44" height="44"><div><strong>${title}</strong><small>${text}</small></div></li>`).join('');
    const photos = document.createElement('div');
    photos.className = 'reference-photos';
    photos.innerHTML = '<img src="/images/landing/vskrytie-dveri-master.webp" width="600" height="800" alt="Мастер вскрывает замок входной двери"><img src="/images/landing/vskrytie-avto-master.webp" width="600" height="800" alt="Мастер вскрывает дверь автомобиля">';
    photo.replaceWith(photos);
    photos.nextElementSibling?.classList.add('reference-call');
  }
  // Wait for React hydration and query parameter resolution before enhancing.
  if (document.readyState === 'complete') setTimeout(apply, 300);
  else window.addEventListener('load', () => setTimeout(apply, 300), { once: true });
})();
