import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const routes = ['/', '/services', '/work', '/pricing', '/about', '/experience', '/skills', '/contact', '/client-portal-development', '/custom-crm', '/business-automation', '/business-websites', '/blog', '/404'];
const siteUrl = 'https://www.buildwithsahil.me';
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

function escapeXml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[char]);
}

function setMeta(html, selector, replacement) {
  const pattern = selector instanceof RegExp ? selector : new RegExp(selector, 'i');
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `  ${replacement}\n  </head>`);
}

function pageStructuredData(route, page, title, description, canonical) {
  const base = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: canonical,
    isPartOf: { '@type': 'WebSite', name: 'Build with Sahil', url: `${siteUrl}/` },
    about: { '@type': 'Person', name: 'Sahil', jobTitle: 'Web, No-code & Automation Developer', url: `${siteUrl}/about` },
  };

  if (page?.serviceId) {
    return {
      ...base,
      mainEntity: {
        '@type': 'Service',
        name: page.label,
        serviceType: page.label,
        description,
        url: canonical,
        provider: { '@type': 'Person', name: 'Sahil', url: `${siteUrl}/` },
        areaServed: 'Worldwide',
      },
    };
  }

  if (page?.project) {
    return {
      ...base,
      mainEntity: {
        '@type': 'CreativeWork',
        name: page.project.title,
        description: page.project.desc,
        url: canonical,
        creator: { '@type': 'Person', name: 'Sahil', url: `${siteUrl}/` },
        genre: page.project.projectType || 'Project',
      },
    };
  }

  return base;
}

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { pages, projects } = await vite.ssrLoadModule('/src/data/content.js');
  const { seoPageFor, projectSlug } = await vite.ssrLoadModule('/src/data/seo-pages.js');
  for (const project of projects) routes.splice(routes.length - 1, 0, `/work/${projectSlug(project)}`);
  const uniqueRoutes = [...new Set(routes)];
  const template = await readFile(join(dist, 'index.html'), 'utf8');

  for (const route of uniqueRoutes) {
    const page = seoPageFor(route, pages) || pages.find((item) => item.path === route);
    const isNotFound = route === '/404';
    const title = page?.title || 'Page not found | Sahil';
    const description = page?.description || 'The page you requested could not be found.';
    const canonicalPath = route === '/' ? '/' : route.replace(/\/$/, '');
    const canonical = `${siteUrl}${canonicalPath}`;
    const appHtml = render(route);
    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = setMeta(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
    html = setMeta(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
    html = setMeta(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
    html = setMeta(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
    html = setMeta(html, /<meta\s+property="og:type"[^>]*>/i, '<meta property="og:type" content="website" />');
    html = setMeta(html, /<meta\s+name="twitter:card"[^>]*>/i, '<meta name="twitter:card" content="summary_large_image" />');
    html = setMeta(html, /<meta\s+name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
    html = setMeta(html, /<meta\s+name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
    html = setMeta(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);

    const robots = isNotFound ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
    html = setMeta(html, /<meta\s+name="robots"[^>]*>/i, `<meta name="robots" content="${robots}" />`);
    const structured = JSON.stringify(pageStructuredData(route, page, title, description, canonical)).replace(/</g, '\\u003c');
    html = setMeta(html, /<script\s+id="page-structured-data"[^>]*>[\s\S]*?<\/script>/i, `<script id="page-structured-data" type="application/ld+json">${structured}</script>`);

    const output = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
    console.log(`Pre-rendered ${route} -> ${output}`);
  }

  const sitemapRoutes = uniqueRoutes.filter((route) => route !== '/404');
  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapRoutes.map((route) => {
      const loc = `${siteUrl}${route === '/' ? '/' : route}`;
      return `  <url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');
  console.log(`Generated sitemap.xml with ${sitemapRoutes.length} canonical URLs`);
} finally {
  await vite.close();
}
