import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** Writes robots.txt and, when the public URL is known, sitemap.xml and canonical tags. */
function seoFiles(siteUrl: string): Plugin {
  const url = siteUrl ? `${siteUrl.replace(/\/+$/, '')}/` : '';
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      // Social crawlers require absolute URLs, so these tags only exist when the URL is known.
      const tags = url
        ? [
            `<link rel="canonical" href="${url}" />`,
            `<meta property="og:url" content="${url}" />`,
            `<meta property="og:image" content="${url}og-image.png" />`,
            `<meta property="og:image:width" content="1200" />`,
            `<meta property="og:image:height" content="630" />`,
            `<meta name="twitter:image" content="${url}og-image.png" />`,
          ].join('\n    ')
        : '';
      return html.replace('<!--seo-url-tags-->', tags);
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}sitemap.xml\n` : ''}`,
      });
      if (!url) return;
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc></url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  // "./" works for both user sites and /repository-name/ project sites.
  const base = env.VITE_BASE_PATH ? `${env.VITE_BASE_PATH.replace(/\/+$/, '')}/` : './';
  return {
    base,
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL ?? '')],
  };
});
