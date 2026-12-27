// O site completo: páginas, títulos e redirecionamentos.
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { collections } from './content/collections.js';
import { nav, site } from './content/site.js';
import { story } from './content/story.js';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import About from './pages/About.jsx';
import Collection from './pages/Collection.jsx';
import Diary from './pages/Diary.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import System from './pages/System.jsx';
import './styles/jardim.css';

// Endereços do site anterior, para que os links antigos continuem a funcionar.
const moved = {
  mapa: '/',
  sobre: '/sobre-mim',
  'farm/ervas-do-sol': '/sobre-mim',
  'quintas/ervas-do-sol': '/sobre-mim',
  'quintas/ervas-do-sol/produtos/cha-de-lavanda': '/sabores',
};

const titles = {
  '': site.name,
  contactos: `Contactos | ${site.name}`,
  sistema: `Sistema de design | ${site.name}`,
  'sobre-mim': `${story.title} | ${site.name}`,
  ...Object.fromEntries(nav.slice(0, 1).map((n) => [n.to.slice(1), `${n.label} | ${site.name}`])),
  ...Object.fromEntries(collections.map((c) => [c.slug, `${c.name} | ${site.name}`])),
};

export default function Jardim() {
  const { pathname } = useLocation();
  const page = pathname.replace(/^\/|\/$/g, '');

  useEffect(() => {
    document.title = titles[page] ?? `Página não encontrada | ${site.name}`;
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
          {collections.map((c) => <Route key={c.slug} path={c.slug} element={<Collection slug={c.slug} />} />)}
          <Route path="sobre-mim" element={<About />} />
          <Route path="contactos" element={<Contact as="h1" />} />
          {site.preview && <Route path="sistema" element={<System />} />}
          {Object.entries(moved).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
