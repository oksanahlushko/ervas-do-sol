import { Link } from 'react-router-dom';
import { useContent } from '../i18n.js';

export default function NotFound() {
  const { path, ui } = useContent();
  return (
    <section className="j-lost">
      <h1>{ui.lost}</h1>
      <p>{ui.lostText}</p>
      <Link className="j-more" to={path('/')}>{ui.lostBack}</Link>
    </section>
  );
}
