import { Link, NavLink } from 'react-router-dom';
import { nav, site } from '../content/site.js';

export default function Header({ large }) {
  return (
    <>
      <header className={large ? 'j-head j-head-large' : 'j-head'}>
        <div className="j-strip">
          <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram</a>
          <span>{site.place}</span>
          <Link to="/contactos">Contactos</Link>
        </div>
        <Link className="j-wordmark" to={site.home} aria-label={`${site.name}, página inicial`}>
          Ervas do Sol
        </Link>
      </header>
      <nav className="j-nav" aria-label="Principal">
        <ul>
          {nav.map((n) => (
            <li key={n.to}><NavLink to={n.to}>{n.label}</NavLink></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
