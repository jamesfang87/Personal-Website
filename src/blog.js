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
          <a class="header-link is-current" href="./blog.html" aria-current="page">Blog</a>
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

function renderPosts(posts) {
  if (!posts.length) {
    return '<p class="blog-empty">No posts yet.</p>';
  }
  return posts
    .map((post) => {
      const title = esc(post.title);
      const linked = post.href
        ? `<a href="${esc(post.href)}">${title}</a>`
        : title;
      return `
        <article class="blog-post">
          ${post.date ? `<p class="blog-post-date">${esc(post.date)}</p>` : ''}
          <h2 class="blog-post-title">${linked}</h2>
          ${post.summary ? `<p class="blog-post-summary">${esc(post.summary)}</p>` : ''}
        </article>`;
    })
    .join('');
}

function renderPage() {
  const { blog } = site;
  return `
    ${renderHeader()}
    <main id="main">
      <section class="blog-hero">
        <div class="container blog-container">
          <h1 class="blog-title">${esc(blog.title)}</h1>
          ${blog.intro ? `<p class="blog-intro">${esc(blog.intro)}</p>` : ''}
        </div>
      </section>
      <section class="blog-body">
        <div class="container blog-container">
          ${renderPosts(blog.posts || [])}
        </div>
      </section>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  document.title = `${site.blog.title} — ${site.name}`;
  app.innerHTML = renderPage();
}

init();
