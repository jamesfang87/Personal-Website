import './styles.css';

import { site } from './data/site.js';
import { escapeHtml as esc } from './lib/utils.js';
import { icons } from './icons.js';

function renderHeader() {
  const { socials } = site;
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="site-title" href="./index.html">← Home</a>
        <nav class="socials" aria-label="Social links">
          <a href="${esc(socials.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">${icons.github}</a>
          <a href="${esc(socials.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>
          <a href="${esc(socials.email)}" aria-label="Email" title="Email">${icons.mail}</a>
        </nav>
      </div>
    </header>
  `;
}

function highlightName(description, name) {
  const safeDesc = esc(description);
  const safeName = esc(name);
  const index = safeDesc.indexOf(safeName);
  if (index === -1) return safeDesc;
  return `${safeDesc.slice(0, index)}<strong>${safeName}</strong>${safeDesc.slice(index + safeName.length)}`;
}

function renderVisual(project) {
  if (project.artworks?.length) {
    const cards = project.artworks
      .map(
        (art, i) => `
          <figure class="placard-card placard-card--${i + 1}">
            <div class="placard-frame placard-frame--${esc(art.frame)}">
              <img src="${esc(art.src)}" alt="" decoding="async" />
            </div>
          </figure>`,
      )
      .join('');
    return `
      <figure class="paper-visual paper-visual--placard" role="img" aria-label="${esc(project.imageAlt)}">
        ${cards}
      </figure>`;
  }
  return `
    <figure class="paper-visual">
      <img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" decoding="async" />
    </figure>`;
}

function renderActions(project) {
  return `
    <a class="paper-button" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">
      ${icons.github}<span>Code</span>
    </a>
    <a class="paper-button paper-button--secondary" href="./releases.html?project=${esc(project.slug)}">Release notes</a>`;
}

function renderProject(project) {
  if (project.centered) {
    return `
      ${renderHeader()}
      <main id="main">
        <section class="paper-hero paper-hero--centered">
          <div class="container paper-centered">
            <h1 class="paper-title">${esc(project.title)}</h1>
            <p class="paper-authors">${esc(site.name)}</p>
            <p class="paper-affiliation">The University of Texas at Austin</p>
            <div class="paper-actions">
              ${renderActions(project)}
            </div>
            ${renderVisual(project)}
            <p class="paper-lead">${highlightName(project.description, project.name)}</p>
            <p class="paper-back"><a href="./index.html#projects">← Back to all projects</a></p>
          </div>
        </section>
      </main>
    `;
  }

  return `
    ${renderHeader()}
    <main id="main">
      <section class="paper-hero paper-hero--split">
        <div class="container">
          <h1 class="paper-title">${esc(project.title)}</h1>
          <div class="paper-grid">
            ${renderVisual(project)}
            <div class="paper-copy">
              <p class="paper-authors">${esc(site.name)}</p>
              <p class="paper-affiliation">The University of Texas at Austin</p>
              <div class="paper-actions">
                ${renderActions(project)}
              </div>
              <p class="paper-lead">${highlightName(project.description, project.name)}</p>
              <p class="paper-back"><a href="./index.html#projects">← Back to all projects</a></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  const slug = document.body.dataset.project;
  const project = site.projects.items.find((item) => item.slug === slug);

  if (!project) {
    app.innerHTML = `
      ${renderHeader()}
      <main id="main">
        <section class="paper-hero">
          <div class="container">
            <h1 class="paper-title">Project not found</h1>
            <p class="paper-back"><a href="./index.html#projects">← Back to all projects</a></p>
          </div>
        </section>
      </main>
    `;
    return;
  }

  document.title = `${project.name} — ${site.name}`;
  app.innerHTML = renderProject(project);
}

init();
