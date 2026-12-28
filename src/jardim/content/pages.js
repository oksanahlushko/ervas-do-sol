// Todas as páginas publicadas, nas duas línguas: endereço, língua, SEO e a página equivalente.
// Usado no site e no build (HTML por página, sitemap e hreflang).
import { enPaths, seoEn } from './en.js';
import { seo } from './seo.js';

const alternates = (pt) => (seoEn[pt] ? { pt, en: enPaths[pt] } : { pt });

export const pages = {};
for (const [pt, meta] of Object.entries(seo)) {
  pages[pt] = { ...meta, lang: 'pt', alternates: alternates(pt) };
}
for (const [pt, meta] of Object.entries(seoEn)) {
  pages[enPaths[pt]] = { ...seo[pt], ...meta, lang: 'en', alternates: alternates(pt) };
}
