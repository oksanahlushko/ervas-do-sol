import { Link } from 'react-router-dom';
import { collections, statusLabels } from '../content/collections.js';
import Figure from '../components/Figure.jsx';

export default function Collection({ slug }) {
  const c = collections.find((x) => x.slug === slug);
  const others = collections.filter((x) => x.slug !== slug);
  return (
    <>
      <section className="j-opening">
        <div>
          <h1>{c.name}</h1>
          <p>{c.intro}</p>
        </div>
        <Figure id={c.photo} ratio={[5, 6]} eager />
      </section>
      <section className={`j-items j-items-${c.items.length % 3 === 1 && c.items.length > 4 ? 'lead' : c.items.length}`} aria-label={`Produtos de ${c.name}`}>
        {c.items.map((item) => (
          <article className="j-item" key={item.name}>
            <Figure id={item.photo} ratio={[4, 5]} note={false} />
            <h2>{item.name}</h2>
            <p>{item.text}</p>
            {statusLabels[item.status] && <p className="j-status">{statusLabels[item.status]}</p>}
          </article>
        ))}
      </section>
      <nav className="j-next" aria-label="Outras coleções">
        {others.map((o) => <Link key={o.slug} to={`/${o.slug}`}>{o.name}</Link>)}
      </nav>
    </>
  );
}
