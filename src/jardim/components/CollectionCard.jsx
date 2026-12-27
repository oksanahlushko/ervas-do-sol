import { Link } from 'react-router-dom';
import Figure from './Figure.jsx';

export default function CollectionCard({ collection, ratio }) {
  return (
    <article className="j-card">
      <Link to={`/${collection.slug}`}>
        <Figure id={collection.photo} ratio={ratio} note={false} />
        <h3>{collection.name}</h3>
        <p>{collection.summary}</p>
      </Link>
    </article>
  );
}
