import Figure from '../components/Figure.jsx';
import { JournalList } from '../components/Journal.jsx';
import { gallery } from '../content/photos.js';

export default function Diary() {
  return (
    <>
      <section className="j-opening">
        <div>
          <h1>O Jardim</h1>
          <p>Um diário do que se planta, do que se colhe e do que se prepara, estação a estação.</p>
        </div>
        <Figure id="jardim" ratio={[5, 6]} eager />
      </section>
      <section className="j-journal" aria-labelledby="titulo-diario">
        <h2 id="titulo-diario">Diário do jardim</h2>
        <JournalList filterable />
      </section>
      <section className="j-gallery" aria-labelledby="titulo-galeria">
        <h2 id="titulo-galeria">O jardim em imagens</h2>
        <div>{gallery.map((id) => <Figure key={id} id={id} ratio={[4, 5]} />)}</div>
      </section>
    </>
  );
}
