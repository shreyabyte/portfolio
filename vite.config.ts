import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { pageMeta } from './src/data/pageMeta';

function withMetadata(html: string, page: typeof pageMeta.home) {
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return html.replaceAll('__PAGE_TITLE__', escape(page.title))
    .replaceAll('__PAGE_DESCRIPTION__', escape(page.description));
}

// Share the built SPA assets while serving route metadata to non-JavaScript crawlers.
const pageHeaders: Plugin = {
  name: 'portfolio-page-headers',
  transformIndexHtml(html, context) {
    if (!context.server) return html;
    return withMetadata(html, context.originalUrl?.startsWith('/projects') ? pageMeta.projects : pageMeta.home);
  },
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const entry = bundle['index.html'];
      if (entry?.type !== 'asset') this.error('Missing portfolio HTML entry');
      const html = entry.source.toString();
      entry.source = withMetadata(html, pageMeta.home);
      this.emitFile({ type: 'asset', fileName: 'projects/index.html', source: withMetadata(html, pageMeta.projects) });
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), pageHeaders],
  server: { port: 3000 },
});
