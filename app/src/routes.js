import { locales } from './locales.js';

export const languages = Object.keys(locales);
export const pages = ['', 'privacy', 'terms', 'updates', 'history', 'holidays'];

// Strip the supported route suffix; the remaining segments are the deployment base.
// This also accepts the old explicit index.html links.
export function parseRoute(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.at(-1) === 'index.html') parts.pop();
  const page = pages.slice(1).includes(parts.at(-1)) ? parts.pop() : '';
  const lang = languages.slice(1).includes(parts.at(-1)) ? parts.pop() : 'ko';
  const basePath = `/${parts.length ? `${parts.join('/')}/` : ''}`;
  return { basePath, lang, page, isHome: page === '' };
}

export function routePath({ basePath = '/', lang = 'ko', page = '' } = {}) {
  return `${basePath}${lang === 'ko' ? '' : `${lang}/`}${page ? `${page}/` : ''}`;
}
