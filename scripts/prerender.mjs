import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { builds, knowledge, catalog } from '../src/content.js';

const serviceRoutes = catalog.map(item => '/services/' + item.slug);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const serverEntry = pathToFileURL(path.join(dist, 'server', 'entry-server.js')).href;
const { render, getMeta } = await import(serverEntry);

const routes = [
  '/',
  '/experience',
  '/projects',
  ...builds.map(item => '/projects/' + item.slug),
  '/skills',
  '/services',
  ...serviceRoutes,
  '/now',
  '/knowledge',
  '/resume',
  ...knowledge.map(item => '/knowledge/' + item.slug),
  '/contact',
  '/privacy-policy',
  '/cookie-policy',
  '/terms'
];

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const setMeta = (html, selector, replacement) => html.replace(selector, replacement);
const pageHtml = (route, markup) => {
  const [title, description] = getMeta(route);
  const canonical = 'https://parthiv.app' + route;
  let html = template.replace('<div id="root"></div>', '<div id="root">' + markup + '</div>');
  html = setMeta(html, /<title>[^<]*<\/title>/, '<title>' + escapeHtml(title) + '</title>');
  html = setMeta(html, /<meta name="description" content="[^"]*"\s*\/>/, '<meta name="description" content="' + escapeHtml(description) + '" />');
  html = setMeta(html, /<link rel="canonical" href="[^"]*"\s*\/>/, '<link rel="canonical" href="' + escapeHtml(canonical) + '" />');
  html = setMeta(html, /<meta property="og:url" content="[^"]*"\s*\/>/, '<meta property="og:url" content="' + escapeHtml(canonical) + '" />');
  html = setMeta(html, /<meta property="og:title" content="[^"]*"\s*\/>/, '<meta property="og:title" content="' + escapeHtml(title) + '" />');
  html = setMeta(html, /<meta property="og:description" content="[^"]*"\s*\/>/, '<meta property="og:description" content="' + escapeHtml(description) + '" />');
  html = setMeta(html, /<meta name="twitter:title" content="[^"]*"\s*\/>/, '<meta name="twitter:title" content="' + escapeHtml(title) + '" />');
  html = setMeta(html, /<meta name="twitter:description" content="[^"]*"\s*\/>/, '<meta name="twitter:description" content="' + escapeHtml(description) + '" />');
  const segments = route.split('/').filter(Boolean);
  const breadcrumbs = [{ name: 'Home', item: 'https://parthiv.app/' }];
  let currentPath = '';
  segments.forEach((segment, index) => {
    currentPath += '/' + segment;
    const name = index === segments.length - 1 ? title.split(' — ')[0] : segment.replaceAll('-', ' ').replace(/\b\w/g, letter => letter.toUpperCase());
    breadcrumbs.push({ name, item: 'https://parthiv.app' + currentPath });
  });
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item
    }))
  };
  html = html.replace('</head>', '<script type="application/ld+json">' + JSON.stringify(breadcrumbData) + '</script></head>');
  return html;
};

for (const route of routes) {
  const markup = render(route);
  const output = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, pageHtml(route, markup), 'utf8');
}

const notFoundMarkup = render('/404');
await writeFile(path.join(dist, '404.html'), pageHtml('/404', notFoundMarkup), 'utf8');

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(route => '  <url><loc>' + escapeHtml('https://parthiv.app' + route) + '</loc></url>'),
  '</urlset>'
].join('\n');
await writeFile(path.join(dist, 'sitemap.xml'), sitemap + '\n', 'utf8');

console.log('Prerendered ' + routes.length + ' routes and generated sitemap.xml.');
