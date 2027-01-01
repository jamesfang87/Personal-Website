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

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function renderReleases(project) {
  const releases = project.releases || [];
  if (!releases.length) {
    return '<p class="release-empty">No release notes yet.</p>';
  }
  return releases
    .map(
      (release) => `
        <article class="release" id="${slugify(release.version)}">
          <div class="release-head">
            <span class="release-version">${esc(release.version)}</span>
            ${release.date ? `<span class="release-date">${esc(release.date)}</span>` : ''}
          </div>
          ${release.title ? `<h3 class="release-title">${esc(release.title)}</h3>` : ''}
          ${
            release.notes?.length
              ? `<ul class="release-notes">${release.notes.map((note) => `<li>${esc(note)}</li>`).join('')}</ul>`
              : ''
          }
        </article>`,
    )
    .join('');
}

function renderSwitcher(currentProject) {
  return `
    <nav class="release-switcher" aria-label="Release notes by project">
      ${site.projects.items
        .filter((project) => project.releases?.length)
        .map((project) => {
          const active = project.slug === currentProject.slug;
          return `<a href="./releases.html?project=${esc(project.slug)}"${active ? ' class="is-current" aria-current="page"' : ''}>${esc(project.name)}</a>`;
        })
        .join('')}
    </nav>`;
}

function renderPage(project) {
  return `
    ${renderHeader()}
    <main id="main">
      <section class="releases-hero">
        <div class="container releases-container">
          <p class="releases-eyebrow">Release notes</p>
          <h1 class="releases-title"><a href="./${esc(project.slug)}.html">${esc(project.name)}</a></h1>
          <p class="releases-back"><a href="./${esc(project.slug)}.html">← Back to ${esc(project.name)}</a></p>
          ${renderSwitcher(project)}
        </div>
      </section>
      <section class="releases-body">
        <div class="container releases-container">
          ${renderReleases(project)}
        </div>
      </section>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('project');
  const project =
    site.projects.items.find((item) => item.slug === slug) || site.projects.items[0];

  document.title = `${project.name} release notes — ${site.name}`;
  app.innerHTML = renderPage(project);
}

init();
