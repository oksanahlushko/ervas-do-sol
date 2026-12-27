import { site } from '../content/site.js';
import { story } from '../content/story.js';
import Figure from '../components/Figure.jsx';

export default function About() {
  return (
    <article className="j-about">
      <Figure id="sobre" ratio={[4, 5]} eager />
      <div>
        <h1>{story.title}</h1>
        <div className="j-prose">{story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <a className="j-more" href={site.instagram.url} target="_blank" rel="noreferrer">Acompanhar no Instagram</a>
      </div>
    </article>
  );
}
