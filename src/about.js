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
          <a class="site-title" href="./index.html">Home</a>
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

function renderVideo(video) {
  if (!video?.id) return '';
  return `
    <div class="about-video">
      <div class="about-video-frame" data-video-frame>
        <button class="about-video-facade" type="button" data-video-play aria-label="Play ${esc(video.title)}">
          <img src="${esc(video.poster)}" width="1280" height="720" alt="${esc(video.posterAlt || '')}" loading="lazy" decoding="async" />
          <span class="about-video-scrim" aria-hidden="true"></span>
          <span class="about-video-meta">
            ${video.kicker ? `<span class="about-video-kicker">${esc(video.kicker)}</span>` : ''}
            <span class="about-video-title">${esc(video.title)}</span>
          </span>
          <span class="about-video-play" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M7 4.6c0-.8.9-1.3 1.6-.9l8 5.4c.6.4.6 1.4 0 1.8l-8 5.4c-.7.4-1.6-.1-1.6-.9V4.6Z"/></svg>
          </span>
        </button>
      </div>
    </div>`;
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
          ${renderVideo(about.video)}
        </div>
      </section>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  document.title = `${site.about.title} — ${site.name}`;
  app.innerHTML = renderPage();

  const playButton = app.querySelector('[data-video-play]');
  if (playButton) {
    playButton.addEventListener('click', () => {
      const frame = playButton.closest('[data-video-frame]');
      const video = site.about.video;
      if (!frame || !video?.id) return;
      const iframe = document.createElement('iframe');
      iframe.className = 'about-video-iframe';
      iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = video.title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.setAttribute('allowfullscreen', '');
      frame.replaceChildren(iframe);
    });
  }
}

init();
