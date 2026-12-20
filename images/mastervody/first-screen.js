import { mountGallery } from './gallery.js?v=21';
import { mountServices } from './services.js?v=21';
import { logo, animateLogo } from './logo.js';

mountServices();
mountGallery();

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
