import { useContent } from '../i18n.js';
import Figure from '../components/Figure.jsx';

export default function About() {
  const { site, story, ui } = useContent();
  return (
    <article className="j-about">
      <Figure id="sobre" ratio={[4, 5]} eager />
      <div>
        <h1>{story.title}</h1>
        <div className="j-prose">{story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <a className="j-more" href={site.instagram.url} target="_blank" rel="noreferrer">{ui.follow}</a>
      </div>
    </article>
  );
}
