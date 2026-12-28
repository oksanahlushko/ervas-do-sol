import { Link, NavLink } from 'react-router-dom';
import { useContent } from '../i18n.js';

export default function Header({ large, alternates }) {
  const { nav, path, site, ui } = useContent();
  const other = ui.otherLang;
  return (
    <>
      <header className={large ? 'j-head j-head-large' : 'j-head'}>
        <div className="j-strip">
          <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram</a>
          <span>{site.place}</span>
          <div>
            <Link to={path('/contactos')}>{ui.contact}</Link>
            <Link to={alternates?.[other.code] ?? (other.code === 'en' ? '/en' : '/')} hrefLang={other.code} lang={other.code} aria-label={other.label}>{other.short}</Link>
          </div>
        </div>
        <Link className="j-wordmark" to={path('/')} aria-label={`${site.name}, ${ui.home}`}>
          Ervas do Sol
        </Link>
      </header>
      <nav className="j-nav" aria-label={ui.mainNav}>
        <ul>
          {nav.map((n) => (
            <li key={n.to}><NavLink to={path(n.to)}>{n.label}</NavLink></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
