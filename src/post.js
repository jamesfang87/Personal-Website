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
          <a class="site-title" href="../index.html">Home</a>
          <a class="header-link" href="../blog.html">Blog</a>
          <a class="header-link" href="../about.html">About me</a>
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

function findPost() {
  const path = decodeURIComponent(window.location.pathname);
  const posts = site.blog.posts || [];
  return (
    posts.find((post) => post.href && path.endsWith(post.href.replace(/^\.\//, ''))) ||
    posts[0] ||
    null
  );
}

function renderPost(post) {
  const title = post ? esc(post.title) : 'Post not found';
  const date = post?.date ? `<p class="post-date">${esc(post.date)}</p>` : '';
  const body = post?.summary ? `<p class="post-body">${esc(post.summary)}</p>` : '';
  document.title = `${post ? post.title : 'Post not found'} — ${site.name}`;
  return `
    ${renderHeader()}
    <main id="main">
      <article class="post-article">
        <div class="container post-container">
          <h1 class="post-title">${title}</h1>
          ${date}
          ${body}
          <p class="post-back"><a href="../blog.html">← Back to blog</a></p>
        </div>
      </article>
    </main>
  `;
}

function init() {
  const app = document.getElementById('app');
  app.innerHTML = renderPost(findPost());
}

init();
