import { Link } from 'react-router-dom';
import { site } from '../content/site.js';

export default function NotFound() {
  return (
    <section className="j-lost">
      <h1>Esta página não existe</h1>
      <p>O endereço pode ter mudado. As coleções e o diário continuam na página inicial.</p>
      <Link className="j-more" to={site.home}>Voltar ao início</Link>
    </section>
  );
}
