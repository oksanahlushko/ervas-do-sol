import { Link } from 'react-router-dom';
import { useContent } from '../i18n.js';

export default function Footer() {
  const { nav, path, site, ui } = useContent();
  return (
    <footer className="j-foot">
      <p className="j-foot-mark">Ervas do Sol</p>
      <ul>
        {nav.map((n) => <li key={n.to}><Link to={path(n.to)}>{n.label}</Link></li>)}
        <li><Link to={path('/contactos')}>{ui.contact}</Link></li>
        {site.preview && <li><Link to="/sistema">Sistema de design</Link></li>}
      </ul>
      <p>{site.place}</p>
      <p className="j-foot-note">{ui.privacy}</p>
    </footer>
  );
}
