import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths, so the built site works from any folder or static host.
  base: './',
  server: {
    host: true,
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: {
        index: new URL('./index.html', import.meta.url).pathname,
        phi: new URL('./phi.html', import.meta.url).pathname,
        nanojax: new URL('./nanojax.html', import.meta.url).pathname,
        placard: new URL('./placard.html', import.meta.url).pathname,
        releases: new URL('./releases.html', import.meta.url).pathname,
        blog: new URL('./blog.html', import.meta.url).pathname,
        about: new URL('./about.html', import.meta.url).pathname,
        cool: new URL('./cool.html', import.meta.url).pathname,
        post0: new URL('./posts/post-0.html', import.meta.url).pathname,
      },
    },
  },
});
