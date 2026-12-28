import { Link } from 'react-router-dom';
import { useContent } from '../i18n.js';
import Figure from './Figure.jsx';

export default function CollectionCard({ collection, ratio }) {
  const { path } = useContent();
  return (
    <article className="j-card">
      <Link to={path(`/${collection.slug}`)}>
        <Figure id={collection.photo} ratio={ratio} note={false} />
        <h3>{collection.name}</h3>
        <p>{collection.summary}</p>
      </Link>
    </article>
  );
}
