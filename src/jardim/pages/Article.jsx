import { Link } from 'react-router-dom';
import { formatDate } from '../content/dates.js';
import Figure from '../components/Figure.jsx';

export default function Article({ article: a }) {
  return (
    <article className="j-article">
      <header className="j-opening">
        <div>
          <h1>{a.title}</h1>
          <p>{a.lead}</p>
          <p className="j-date"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
        </div>
        <Figure id={a.photo} ratio={[5, 6]} eager />
      </header>
      <dl className="j-summary">
        {a.summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <div className="j-article-body">
        {a.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.photo && <Figure id={s.photo} ratio={[3, 2]} />}
            {s.text.map((p) => <p key={p}>{p}</p>)}
            {s.table && (
              <table>
                <caption>{s.table.caption}</caption>
                <tbody>
                  {s.table.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                </tbody>
              </table>
            )}
            {s.after?.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <Link className="j-more" to="/diario">Voltar ao diário</Link>
      </div>
    </article>
  );
}
