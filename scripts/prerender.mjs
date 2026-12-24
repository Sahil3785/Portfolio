import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const routes = ['/', '/services', '/work', '/about', '/experience', '/skills', '/contact', '/client-portal-development', '/custom-crm', '/business-automation', '/business-websites', '/blog', '/404'];
const vite = await createServer({
  configFile: join(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function setMeta(html, selector, replacement) {
  const pattern = selector instanceof RegExp ? selector : new RegExp(selector, 'i');
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `  ${replacement}\n  </head>`);
}

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { pages, projects } = await vite.ssrLoadModule('/src/data/content.js');
  const { seoPageFor, projectSlug } = await vite.ssrLoadModule('/src/data/seo-pages.js');
  for (const project of projects) routes.splice(routes.length - 1, 0, `/work/${projectSlug(project)}`);
  const template = await readFile(join(dist, 'index.html'), 'utf8');

  for (const route of routes) {
    const page = seoPageFor(route, pages) || pages.find((item) => item.path === route);
    const title = page?.title || 'Page not found | Sahil';
    const description = page?.description || 'The page you requested could not be found.';
    const canonical = `https://www.buildwithsahil.me${route === '/404' ? '/404' : route}`;
    const appHtml = render(route);
    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = setMeta(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
    html = setMeta(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
    html = setMeta(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
    html = setMeta(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
    html = setMeta(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
    if (route === '/404') {
      html = setMeta(html, /<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />');
    }

    const output = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
    console.log(`Pre-rendered ${route} -> ${output}`);
  }
} finally {
  await vite.close();
}
