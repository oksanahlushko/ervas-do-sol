// O site completo: páginas, títulos e descrições, em português e em inglês (/en).
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { pages } from './content/pages.js';
import { siteUrl } from './content/seo.js';
import { ContentContext, contentFor } from './i18n.js';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import About from './pages/About.jsx';
import Article from './pages/Article.jsx';
import Collection from './pages/Collection.jsx';
import Diary from './pages/Diary.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import System from './pages/System.jsx';
import './styles/jardim.css';

export default function Jardim() {
  const { pathname } = useLocation();
  const current = pathname.replace(/\/+$/, '') || '/';
  const content = contentFor(current);
  const { articles, collections, htmlLang, path, site, ui } = content;
  const meta = pages[current];

  useEffect(() => {
    document.documentElement.lang = htmlLang;
    document.title = meta?.title ?? `${ui.lostTitle} | ${site.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.description ?? '');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', siteUrl + current);
    // As páginas que não existem não devem aparecer no Google.
    document.querySelector('meta[name="robots"]')?.setAttribute('content', meta ? 'index, follow' : 'noindex');
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
      const alt = meta?.alternates[link.hreflang === 'en' ? 'en' : 'pt'];
      if (alt) link.href = siteUrl + alt;
      else link.remove();
    });
    window.scrollTo(0, 0);
  }, [current, htmlLang, meta, site, ui]);

  return (
    <ContentContext.Provider value={content}>
      <div className="jardim" lang={htmlLang}>
        <a className="j-skip" href="#conteudo">{ui.skip}</a>
        <Header large={current === path('/')} alternates={meta?.alternates} />
        <main id="conteudo" tabIndex={-1}>
          <Routes>
            <Route path={path('/')} element={<Home />} />
            <Route path={path('/diario')} element={<Diary />} />
            {articles.map((a) => <Route key={a.slug} path={path(`/diario/${a.slug}`)} element={<Article article={a} />} />)}
            {collections.map((c) => <Route key={c.slug} path={path(`/${c.slug}`)} element={<Collection slug={c.slug} />} />)}
            <Route path={path('/sobre-mim')} element={<About />} />
            <Route path={path('/contactos')} element={<Contact as="h1" />} />
            {site.preview && <Route path="/sistema" element={<System />} />}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Analytics />
      </div>
    </ContentContext.Provider>
  );
}
