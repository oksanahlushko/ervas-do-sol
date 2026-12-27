import { Link } from 'react-router-dom';
import { collections } from '../content/collections.js';
import { site } from '../content/site.js';
import { story } from '../content/story.js';
import CollectionCard from '../components/CollectionCard.jsx';
import Contact from '../components/Contact.jsx';
import Figure from '../components/Figure.jsx';
import { JournalList } from '../components/Journal.jsx';

const ratios = [[4, 5], [1, 1], [3, 4]];

export default function Home() {
  return (
    <>
      <section className="j-hero">
        <Figure id="hero" ratio={[7, 5]} eager className="j-develop" />
        <div className="j-hero-text">
          <h1>{site.slogan}</h1>
          <p>{site.intro}</p>
          <Link className="j-more" to="/diario">Entrar no jardim</Link>
        </div>
      </section>

      <section className="j-collections" aria-labelledby="colecoes">
        <h2 id="colecoes">Três coleções, um só jardim</h2>
        <div className="j-cards">
          {collections.map((c, i) => <CollectionCard key={c.slug} collection={c} ratio={ratios[i]} />)}
        </div>
      </section>

      <section className="j-story" aria-labelledby="historia">
        <Figure id="historia" ratio={[5, 6]} />
        <div>
          <h2 id="historia">{story.title}</h2>
          {story.teaser.map((p) => <p key={p}>{p}</p>)}
          <Link className="j-more" to="/sobre-mim">Ler a história</Link>
        </div>
      </section>

      <section className="j-journal" aria-labelledby="titulo-diario">
        <div className="j-row-head">
          <h2 id="titulo-diario">Diário do jardim</h2>
          <Link className="j-more" to="/diario">Ver todo o diário</Link>
        </div>
        <JournalList limit={3} />
      </section>

      <Contact />
    </>
  );
}
