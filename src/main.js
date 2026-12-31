import '@fontsource-variable/space-grotesk';
import './styles.css';

import { site } from './data/site.js';
import { escapeHtml as esc } from './lib/utils.js';

function renderHero() {
  const { hero, about } = site;
  return `
    <section class="hero" id="about" aria-labelledby="hero-name">
      <div class="container hero-inner">
        <div class="hero-photo">
          <img
            src="${esc(hero.photo)}"
            alt="${esc(hero.photoAlt)}"
            width="400"
            height="400"
            data-photo
          />
        </div>
        <div class="hero-copy">
          <h1 class="hero-name" id="hero-name">
            <span>${esc(hero.firstName)}</span> <span>${esc(hero.lastName)}</span>
          </h1>
          <p class="hero-statement">${esc(about.statement)}</p>
        </div>
      </div>
    </section>
  `;
}

function renderApp() {
  return `
    <main id="main">
      ${renderHero()}
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  app.innerHTML = renderApp();
  document.body.classList.add('is-ready');

  // Fall back to the placeholder portrait until a real photo is uploaded.
  const photo = app.querySelector('[data-photo]');
  if (photo) {
    photo.addEventListener('error', () => {
      if (photo.getAttribute('src') !== site.hero.photoFallback) {
        photo.src = site.hero.photoFallback;
      }
    });
  }
}

init();
