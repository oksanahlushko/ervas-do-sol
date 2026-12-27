import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../content/dates.js';
import { journal, journalTypes } from '../content/journal.js';
import { site } from '../content/site.js';
import Figure from './Figure.jsx';

const visibleEntries = () =>
  journal
    .filter((e) => !e.draft || site.preview)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

export function JournalEntry({ entry, ratio = [3, 4] }) {
  return (
    <article className="j-entry">
      <Figure id={entry.photo} ratio={ratio} note={false} />
      <p className="j-kind">
        {journalTypes[entry.type]}
        {entry.date && <time dateTime={entry.date}>{formatDate(entry.date)}</time>}
        {entry.draft && <span>Modelo por preencher</span>}
      </p>
      <h3>{entry.article ? <Link to={`/diario/${entry.article}`}>{entry.title}</Link> : entry.title}</h3>
      <p>{entry.text}</p>
      {entry.article && <Link className="j-more" to={`/diario/${entry.article}`} aria-label={`Ler o artigo: ${entry.title}`}>Ler o artigo</Link>}
    </article>
  );
}

function Empty() {
  return (
    <p className="j-empty">
      Ainda não há registos aqui. Até lá, o jardim está no{' '}
      <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram</a>.
    </p>
  );
}

export function JournalList({ limit, filterable = false }) {
  const [type, setType] = useState('todos');
  const types = Object.entries(journalTypes).filter(([key]) => visibleEntries().some((e) => e.type === key));
  const entries = visibleEntries().filter((e) => type === 'todos' || e.type === type).slice(0, limit);
  return (
    <>
      {filterable && (
        <div className="j-filter" role="group" aria-label="Filtrar o diário">
          {[['todos', 'Tudo'], ...types].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={type === key} onClick={() => setType(key)}>{label}</button>
          ))}
        </div>
      )}
      {entries.length ? (
        <div className="j-entries" aria-live="polite">{entries.map((e) => <JournalEntry key={e.id} entry={e} />)}</div>
      ) : <Empty />}
    </>
  );
}
