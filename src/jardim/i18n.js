// Junta os textos da língua atual. Em qualquer componente: const { site, ui, path } = useContent();
import { createContext, useContext } from 'react';
import { articles } from './content/articles.js';
import { collections, statusLabels } from './content/collections.js';
import {
  articlesEn, collectionsEn, enPaths, journalEn, journalTypesEn, navEn, photoAltsEn, siteEn, statusLabelsEn, storyEn,
} from './content/en.js';
import { journal, journalTypes } from './content/journal.js';
import { photos } from './content/photos.js';
import { nav, site } from './content/site.js';
import { story } from './content/story.js';
import { ui } from './content/ui.js';

const pt = {
  lang: 'pt', htmlLang: 'pt-PT', path: (p) => p,
  site, nav, collections, statusLabels, journal, journalTypes, articles, story, photos, ui: ui.pt,
};

const enPath = (p) => enPaths[p] ?? '/en';
const en = {
  lang: 'en', htmlLang: 'en', path: enPath,
  site: { ...site, ...siteEn, whatsapp: { ...site.whatsapp, message: siteEn.message } },
  nav: nav.map((n) => ({ to: n.to, label: navEn[n.to] ?? n.label })),
  collections: collections.map((c) => ({
    ...c, ...collectionsEn[c.slug],
    items: c.items.map((i) => ({ ...i, ...collectionsEn[c.slug]?.items[i.photo] })),
  })),
  statusLabels: statusLabelsEn,
  journal: journal.filter((e) => journalEn[e.id]).map((e) => ({ ...e, ...journalEn[e.id] })),
  journalTypes: journalTypesEn,
  articles: articles.filter((a) => articlesEn[a.slug]).map((a) => ({ ...a, ...articlesEn[a.slug] })),
  story: storyEn,
  photos: Object.fromEntries(Object.entries(photos).map(([id, p]) => [id, { ...p, alt: photoAltsEn[id] ?? p.alt }])),
  ui: ui.en,
};

export const contentFor = (pathname) => (/^\/en(\/|$)/.test(pathname) ? en : pt);
export const ContentContext = createContext(pt);
export const useContent = () => useContext(ContentContext);
