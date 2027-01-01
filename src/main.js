import './styles.css';

import { site } from './data/site.js';
import { escapeHtml as esc } from './lib/utils.js';
import { icons } from './icons.js';

function renderHeader() {
  const { socials } = site;
  return `
    <header class="site-header">
      <div class="container header-inner">
        <div class="header-left">
          <a class="site-title is-current" href="./index.html" aria-current="page">Home</a>
          <a class="header-link" href="./blog.html">Blog</a>
          <a class="header-link" href="./about.html">About me</a>
        </div>
        <nav class="socials" aria-label="Social links">
          <a href="${esc(socials.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">${icons.github}</a>
          <a href="${esc(socials.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>
          <a href="${esc(socials.email)}" aria-label="Email" title="Email">${icons.mail}</a>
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
          <p class="hero-statement">${renderRichText(hero.statement, '', true)}</p>
        </div>
      </div>
    </section>
  `;
}

function renderRichText(text, linkClass = '', newTab = false) {
  return esc(text).replace(
    /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g,
    (match, label, href, bold) => {
      if (bold !== undefined) return `<strong>${bold}</strong>`;
      const safeHref = /^(https?:\/\/|mailto:|\/|\.\/|#)/.test(href) ? href : '#';
      const classes = linkClass ? ` class="${linkClass}"` : '';
      const blank = newTab ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a${classes} href="${safeHref}"${blank}>${label}</a>`;
    },
  );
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
              <span class="news-text">${renderRichText(item.text, 'news-link')}</span>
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
              ${item.advisor ? `<p class="research-advisor">${renderRichText(item.advisor, '', true)}</p>` : ''}
              <p class="research-desc">${renderRichText(item.description)}</p>
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderThumb(item) {
  if (item.artworks?.length) {
    const cards = item.artworks
      .map(
        (art, i) => `
              <figure class="placard-card placard-card--${i + 1}">
                <div class="placard-frame placard-frame--${esc(art.frame)}">
                  <img src="${esc(art.src)}" alt="" loading="lazy" decoding="async" />
                </div>
              </figure>`,
      )
      .join('');
    return `<span class="project-thumb project-thumb--placard" aria-hidden="true">${cards}</span>`;
  }
  return `<img src="${esc(item.image)}" alt="" loading="lazy" decoding="async" />`;
}

function renderProjects() {
  const { projects } = site;
  return `
    <section class="section" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <h2 class="section-title" id="projects-title">${esc(projects.title)}</h2>
        <div class="project-list">
          ${projects.items
            .filter((item) => !item.hidden)
            .map(
              (item) => `
            <article class="project-item">
              <a class="project-thumb" href="./${esc(item.slug)}.html" tabindex="-1" aria-hidden="true">
                ${renderThumb(item)}
              </a>
              <div class="project-body">
                <h3 class="project-name"><a href="./${esc(item.slug)}.html">${esc(item.title)}</a></h3>
                <p class="project-desc">${esc(item.description)}</p>
                <p class="project-meta">
                  <a class="project-link" href="./${esc(item.slug)}.html">[project page]</a>
                  <a class="project-link" href="${esc(item.repo)}" target="_blank" rel="noopener noreferrer">[code]</a>
                </p>
              </div>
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
  for (const photo of app.querySelectorAll('[data-photo]')) {
    photo.addEventListener('error', () => {
      if (photo.getAttribute('src') !== site.hero.photoFallback) {
        photo.src = site.hero.photoFallback;
      }
    });
  }
}

init();
