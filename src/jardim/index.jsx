// O site completo: páginas, títulos e descrições.
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { collections } from './content/collections.js';
import { seo, siteUrl } from './content/seo.js';
import { site } from './content/site.js';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import { articles } from './content/articles.js';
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
  const page = pathname.replace(/^\/|\/$/g, '');

  useEffect(() => {
    const meta = seo[`/${page}`];
    document.title = meta?.title ?? `Página não encontrada | ${site.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.description ?? '');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', siteUrl + (page ? `/${page}` : '/'));
    // As páginas que não existem não devem aparecer no Google.
    document.querySelector('meta[name="robots"]')?.setAttribute('content', meta ? 'index, follow' : 'noindex');
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="jardim" lang="pt-PT">
      <a className="j-skip" href="#conteudo">Saltar para o conteúdo</a>
      <Header large={page === ''} />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="diario" element={<Diary />} />
          {articles.map((a) => <Route key={a.slug} path={`diario/${a.slug}`} element={<Article article={a} />} />)}
          {collections.map((c) => <Route key={c.slug} path={c.slug} element={<Collection slug={c.slug} />} />)}
          <Route path="sobre-mim" element={<About />} />
          <Route path="contactos" element={<Contact as="h1" />} />
          {site.preview && <Route path="sistema" element={<System />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
