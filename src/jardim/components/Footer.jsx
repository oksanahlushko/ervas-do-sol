import { Link } from 'react-router-dom';
import { nav, site } from '../content/site.js';

export default function Footer() {
  return (
    <footer className="j-foot">
      <p className="j-foot-mark">Ervas do Sol</p>
      <ul>
        {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
        <li><Link to="/contactos">Contactos</Link></li>
        {site.preview && <li><Link to="/sistema">Sistema de design</Link></li>}
      </ul>
      <p>{site.place}</p>
    </footer>
  );
}
