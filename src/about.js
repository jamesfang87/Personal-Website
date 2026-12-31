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
          <a class="site-title" href="./index.html">← Home</a>
          <a class="header-link" href="./blog.html">Blog</a>
          <a class="header-link is-current" href="./about.html" aria-current="page">About me</a>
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

function renderPage() {
  const { about } = site;
  const paragraphs = (about.paragraphs || []).map((text) => `<p>${esc(text)}</p>`).join('');
  return `
    ${renderHeader()}
    <main id="main">
      <section class="about-hero">
        <div class="container about-container">
          <h1 class="about-title">${esc(about.title)}</h1>
        </div>
      </section>
      <section class="about-body">
        <div class="container about-container">
          <div class="about-text">${paragraphs}</div>
        </div>
      </section>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  document.title = `${site.about.title} — ${site.name}`;
  app.innerHTML = renderPage();
}

init();
