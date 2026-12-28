import Figure from '../components/Figure.jsx';
import { JournalList } from '../components/Journal.jsx';
import { useContent } from '../i18n.js';
import { gallery } from '../content/photos.js';

export default function Diary() {
  const { ui } = useContent();
  return (
    <>
      <section className="j-opening">
        <div>
          <h1>{ui.garden}</h1>
          <p>{ui.gardenIntro}</p>
        </div>
        <Figure id="jardim" ratio={[5, 6]} eager />
      </section>
      <section className="j-journal" aria-labelledby="titulo-diario">
        <h2 id="titulo-diario">{ui.journal}</h2>
        <JournalList filterable />
      </section>
      <section className="j-gallery" aria-labelledby="titulo-galeria">
        <h2 id="titulo-galeria">{ui.gallery}</h2>
        <div>{gallery.map((id) => <Figure key={id} id={id} ratio={[4, 5]} />)}</div>
      </section>
    </>
  );
}
