import { Link } from 'react-router-dom';
import { useContent } from '../i18n.js';
import Figure from '../components/Figure.jsx';

export default function Collection({ slug }) {
  const { collections, path, statusLabels, ui } = useContent();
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
      <section className={`j-items j-items-${c.items.length % 3 === 1 && c.items.length > 4 ? 'lead' : c.items.length}`} aria-label={`${ui.productsOf} ${c.name}`}>
        {c.items.map((item) => (
          <article className="j-item" key={item.photo}>
            <Figure id={item.photo} ratio={[4, 5]} note={false} />
            <h2>{item.name}</h2>
            <p>{item.text}</p>
            {statusLabels[item.status] && <p className="j-status">{statusLabels[item.status]}</p>}
          </article>
        ))}
      </section>
      <nav className="j-next" aria-label={ui.otherCollections}>
        {others.map((o) => <Link key={o.slug} to={path(`/${o.slug}`)}>{o.name}</Link>)}
      </nav>
    </>
  );
}
