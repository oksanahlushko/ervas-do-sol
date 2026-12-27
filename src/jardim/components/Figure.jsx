import { photos } from '../content/photos.js';
import { site } from '../content/site.js';
import Photogram from './Photogram.jsx';

/** Fotografia do registo content/photos.js, ou impressão solar enquanto não houver. */
export default function Figure({ id, ratio = [4, 5], className = '', eager = false, note = true }) {
  const p = photos[id];
  return (
    <figure className={`j-figure ${className}`}>
      <div className="j-frame" style={{ aspectRatio: `${ratio[0]} / ${ratio[1]}` }}>
        {p.src ? (
          <img src={p.src} alt={p.alt} style={{ objectPosition: p.focus }} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
        ) : (
          <Photogram {...p.print} ratio={ratio} />
        )}
      </div>
      {!p.src && (
        <figcaption>
          {site.preview && note ? `Ilustração provisória. Fotografia a colocar: ${p.brief}.` : 'Ilustração provisória'}
        </figcaption>
      )}
    </figure>
  );
}
