import './styles.css';

import { site } from './data/site.js';
import { escapeHtml as esc } from './lib/utils.js';

const icons = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.78 24h20.44c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function renderHeader() {
  const { socials, name } = site;
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="site-title" href="#about">${esc(name)}</a>
        <nav class="socials" aria-label="Social links">
          <a href="${esc(socials.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">${icons.github}</a>
          <a href="${esc(socials.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>
        </nav>
      </div>
    </header>
  `;
}

function renderHero() {
  const { hero } = site;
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
          <p class="hero-statement">${esc(hero.statement)}</p>
        </div>
      </div>
    </section>
  `;
}

function renderNews() {
  const { news } = site;
  return `
    <section class="section" id="news" aria-labelledby="news-title">
      <div class="container">
        <h2 class="section-title" id="news-title">${esc(news.title)}</h2>
        <ul class="news-list">
          ${news.items
            .map(
              (item) => `
            <li class="news-item">
              <span class="news-date">${esc(item.date)}</span>
              <span class="news-text">${esc(item.text)}</span>
            </li>`,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}

function renderResearch() {
  const { research } = site;
  return `
    <section class="section" id="research" aria-labelledby="research-title">
      <div class="container">
        <h2 class="section-title" id="research-title">${esc(research.title)}</h2>
        <div class="research-list">
          ${research.items
            .map(
              (item) => `
            <article class="research-item">
              <h3 class="research-name">${esc(item.title)}</h3>
              <p class="research-desc">${esc(item.description)}</p>
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProjects() {
  const { projects } = site;
  return `
    <section class="section" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <h2 class="section-title" id="projects-title">${esc(projects.title)}</h2>
        <div class="project-list">
          ${projects.items
            .map(
              (item) => `
            <article class="project-item">
              <h3 class="project-name">${esc(item.name)}</h3>
              <p class="project-desc">${esc(item.description)}</p>
              <a class="project-link" href="${esc(item.repo)}" target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>${icons.arrowUpRight}
              </a>
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderApp() {
  return `
    ${renderHeader()}
    <main id="main">
      ${renderHero()}
      ${renderNews()}
      ${renderResearch()}
      ${renderProjects()}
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
