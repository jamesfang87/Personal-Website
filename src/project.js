import './styles.css';

import { site } from './data/site.js';
import { escapeHtml as esc } from './lib/utils.js';
import { icons } from './icons.js';

function renderInlineLinks(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
      const safeHref = /^(https?:\/\/|mailto:|\/|\.\/|#)/.test(href) ? href : '#';
      return `<a href="${safeHref}">${label}</a>`;
    });
}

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
  if (project.image) {
    return `
      <figure class="paper-visual">
        <img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" decoding="async" />
      </figure>`;
  }
  return '';
}

function renderActions(project) {
  const buttons = [];
  if (project.repo) {
    buttons.push(`
      <a class="paper-button" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">
        ${icons.github}<span>Code</span>
      </a>`);
  }
  if (project.technicalReport) {
    buttons.push(`<span class="paper-button paper-button--disabled" aria-disabled="true">${icons.doc}<span>Technical report</span></span>`);
  }
  if (project.releases?.length) {
    buttons.push('<a class="paper-button paper-button--secondary" href="#release-notes">Release notes</a>');
  }
  if (!buttons.length) return '';
  return `<div class="paper-actions">${buttons.join('')}</div>`;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function renderReleaseSummary(project) {
  const releases = project.releases || [];
  if (!releases.length) return '';
  const fullNotesHref = `./releases.html?project=${esc(project.slug)}`;
  const rows = releases
    .slice(0, 3)
    .map(
      (release) => `
          <a class="release-summary" href="${fullNotesHref}#${slugify(release.version)}">
            <span class="release-version">${esc(release.version)}</span>
            ${release.date ? `<span class="release-date">${esc(release.date)}</span>` : ''}
            <span class="release-summary-title">${esc(release.title || 'Release')}</span>
            <span class="release-summary-arrow" aria-hidden="true">→</span>
          </a>`,
    )
    .join('');

  return `
    <section class="paper-releases" id="release-notes" aria-labelledby="release-notes-title">
      <div class="container">
        <div class="paper-releases-head">
          <h2 class="paper-releases-title" id="release-notes-title">Release notes</h2>
          <a class="paper-releases-all" href="${fullNotesHref}">Full release notes →</a>
        </div>
        ${rows}
      </div>
    </section>`;
}

const PHI_KEYWORDS = new Set([
  'fun', 'let', 'mut', 'while', 'if', 'else', 'return', 'for', 'in', 'struct', 'enum',
  'impl', 'trait', 'public', 'with', 'module', 'import', 'match', 'self', 'true', 'false',
  'any', 'iso', 'new', 'type', 'dyn',
]);
const PHI_TYPES = new Set([
  'i8', 'i16', 'i32', 'i64', 'u8', 'u16', 'u32', 'u64', 'f32', 'f64', 'bool', 'char', 'str',
  'String', 'Array', 'Option', 'Result', 'Self', 'Tuple',
]);
const PY_KEYWORDS = new Set([
  'def', 'return', 'import', 'from', 'as', 'if', 'else', 'elif', 'for', 'in', 'while', 'class',
  'lambda', 'and', 'or', 'not', 'pass', 'with', 'yield', 'try', 'except', 'finally', 'raise',
  'is', 'assert', 'async', 'await', 'del', 'break', 'continue', 'global', 'nonlocal',
]);

function highlightCode(code, lang) {
  const isPhi = lang === 'phi';
  const isPython = lang === 'python' || lang === 'py';
  if (!isPhi && !isPython) return esc(code);
  const comment = isPhi ? '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/' : '#[^\\n]*';
  const tokenRe = new RegExp(
    comment +
      String.raw`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d[\d_]*(?:\.\d+)?(?:_[A-Za-z0-9]+)?\b|[A-Za-z_][A-Za-z0-9_]*`,
    'g',
  );
  let out = '';
  let last = 0;
  let match;
  while ((match = tokenRe.exec(code))) {
    out += esc(code.slice(last, match.index));
    const tok = match[0];
    let cls = '';
    if (tok.startsWith('//') || tok.startsWith('/*') || tok.startsWith('#')) cls = 'tok-com';
    else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'tok-str';
    else if (/^\d/.test(tok)) cls = 'tok-num';
    else if (isPhi && PHI_KEYWORDS.has(tok)) cls = 'tok-kw';
    else if (isPython && PY_KEYWORDS.has(tok)) cls = 'tok-kw';
    else if (isPhi && (PHI_TYPES.has(tok) || /^[A-Z]/.test(tok))) cls = 'tok-type';
    else if (isPython && (tok === 'True' || tok === 'False' || tok === 'None')) cls = 'tok-kw';
    else if (isPython && /^[A-Z]/.test(tok)) cls = 'tok-type';
    else if (isPython && tok === 'nanojax') cls = 'tok-type';
    out += cls ? `<span class="${cls}">${esc(tok)}</span>` : esc(tok);
    last = tokenRe.lastIndex;
  }
  out += esc(code.slice(last));
  return out;
}

function renderReadme(project) {
  if (!project.readme) return '';
  const blocks = (project.readme.blocks || [])
    .map((block) => {
      if (block.type === 'h2') {
        return `<h2 id="${slugify(block.text)}">${renderInlineLinks(block.text)}</h2>`;
      }
      if (block.type === 'h3') {
        return `<h3 id="${slugify(block.text)}">${renderInlineLinks(block.text)}</h3>`;
      }
      if (block.type === 'h') return `<h3>${renderInlineLinks(block.text)}</h3>`;
      if (block.type === 'code') {
        const lang = block.lang || (project.slug === 'nanojax' ? 'python' : '');
        return `<pre><code>${highlightCode(block.text, lang)}</code></pre>`;
      }
      if (block.type === 'ul' || block.type === 'ol') {
        const tag = block.type;
        return `<${tag}>${(block.items || []).map((item) => `<li>${renderInlineLinks(item)}</li>`).join('')}</${tag}>`;
      }
      if (block.type === 'table') {
        const head = (block.head || []).map((cell) => `<th>${renderInlineLinks(cell)}</th>`).join('');
        const rows = (block.rows || [])
          .map((row) => `<tr>${row.map((cell) => `<td>${renderInlineLinks(cell)}</td>`).join('')}</tr>`)
          .join('');
        return `<div class="paper-readme-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      return `<p>${renderInlineLinks(block.text)}</p>`;
    })
    .join('');
  return `
    <section class="paper-readme" id="overview" aria-labelledby="overview-title">
      <div class="container">
        <h2 class="paper-readme-title" id="overview-title">${esc(project.readme.title)}</h2>
        <div class="paper-readme-body">${blocks}</div>
      </div>
    </section>`;
}

function renderResults(project) {
  const results = project.results;
  if (!results) return '';

  let body = '';
  if (results.blocks?.length) {
    body = `<div class="paper-results-body">${results.blocks
      .map((block) => {
        if (block.type === 'h3') return `<h3>${renderInlineLinks(block.text)}</h3>`;
        if (block.type === 'figure' || block.type === 'row') {
          const figures = (block.type === 'row' ? block.items || [] : [block])
            .map(
              (item) => `
            <figure class="paper-result">
              <img src="${esc(item.src)}" alt="${esc(item.alt || '')}" loading="lazy" decoding="async" />
              ${item.caption ? `<figcaption>${renderInlineLinks(item.caption)}</figcaption>` : ''}
            </figure>`,
            )
            .join('');
          return block.type === 'row' ? `<div class="paper-figure-row">${figures}</div>` : figures;
        }
        if (block.type === 'table') {
          const head = (block.head || []).map((cell) => `<th>${renderInlineLinks(cell)}</th>`).join('');
          const rows = (block.rows || [])
            .map((row) => `<tr>${row.map((cell) => `<td>${renderInlineLinks(cell)}</td>`).join('')}</tr>`)
            .join('');
          return `
            <figure class="paper-table">
              ${block.caption ? `<figcaption>${renderInlineLinks(block.caption)}</figcaption>` : ''}
              <div class="paper-results-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
            </figure>`;
        }
        return `<p>${renderInlineLinks(block.text || '')}</p>`;
      })
      .join('')}</div>`;
  } else if (results.image) {
    body = `
      <figure class="paper-result">
        <img src="${esc(results.image)}" alt="${esc(results.imageAlt || '')}" decoding="async" />
        ${results.caption ? `<figcaption>${renderInlineLinks(results.caption)}</figcaption>` : ''}
      </figure>`;
  } else {
    return '';
  }

  return `
    <section class="paper-results" id="results" aria-labelledby="results-title">
      <div class="container">
        <h2 class="paper-section-title" id="results-title">Results</h2>
        ${body}
      </div>
    </section>`;
}

function renderAcknowledgements(project) {
  if (!Array.isArray(project.acknowledgements)) return '';
  const paragraphs = project.acknowledgements.length
    ? project.acknowledgements
        .map((text) => `<p>${renderInlineLinks(text)}</p>`)
        .join('')
    : '';
  return `
    <section class="paper-acknowledgements" id="acknowledgements" aria-labelledby="acknowledgements-title">
      <div class="container">
        <h2 class="paper-acknowledgements-title" id="acknowledgements-title">Acknowledgements</h2>
        <div class="paper-acknowledgements-body">${paragraphs}</div>
      </div>
    </section>`;
}

function renderTitle(project) {
  return renderInlineLinks(project.title);
}

function renderProject(project) {
  const titleHtml = renderTitle(project);
  const titleClass = project.title.includes('**') ? 'paper-title paper-title--rich' : 'paper-title';
  if (project.centered) {
    return `
      ${renderHeader()}
      <main id="main">
        <section class="paper-hero paper-hero--centered${project.results ? ' paper-hero--has-results' : ''}">
          <div class="container paper-centered">
            <h1 class="${titleClass}">${titleHtml}</h1>
            ${project.hideAttribution ? '' : `<p class="paper-authors">${esc(site.name)}</p>
            <p class="paper-affiliation">The University of Texas at Austin</p>`}
            ${renderActions(project)}
            ${renderVisual(project)}
            <p class="paper-lead">${highlightName(project.description, project.name)}</p>
            <p class="paper-back"><a href="./index.html#projects">← Back to all projects</a></p>
          </div>
        </section>
        ${renderReadme(project)}
        ${renderResults(project)}
        ${renderAcknowledgements(project)}
        ${renderReleaseSummary(project)}
      </main>
    `;
  }

  return `
    ${renderHeader()}
    <main id="main">
      <section class="paper-hero paper-hero--split">
        <div class="container">
          <h1 class="${titleClass}">${titleHtml}</h1>
          <div class="paper-grid">
            ${renderVisual(project)}
            <div class="paper-copy">
              ${project.hideAttribution ? '' : `<p class="paper-authors">${esc(site.name)}</p>
              <p class="paper-affiliation">The University of Texas at Austin</p>`}
              ${renderActions(project)}
              <p class="paper-lead">${highlightName(project.description, project.name)}</p>
            </div>
          </div>
          <p class="paper-back paper-back--centered"><a href="./index.html#projects">← Back to all projects</a></p>
        </div>
      </section>
      ${renderReleaseSummary(project)}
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
