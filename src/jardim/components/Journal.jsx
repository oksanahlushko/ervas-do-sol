import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../content/dates.js';
import { useContent } from '../i18n.js';
import Figure from './Figure.jsx';

const visibleEntries = ({ journal, site }) =>
  journal
    .filter((e) => !e.draft || site.preview)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

export function JournalEntry({ entry, ratio = [3, 4] }) {
  const { journalTypes, lang, path, ui } = useContent();
  const to = entry.article && path(`/diario/${entry.article}`);
  return (
    <article className="j-entry">
      <Figure id={entry.photo} ratio={ratio} note={false} />
      <p className="j-kind">
        {journalTypes[entry.type]}
        {entry.date && <time dateTime={entry.date}>{formatDate(entry.date, lang)}</time>}
        {entry.draft && <span>{ui.draft}</span>}
      </p>
      <h3>{entry.article ? <Link to={to}>{entry.title}</Link> : entry.title}</h3>
      <p>{entry.text}</p>
      {entry.article && <Link className="j-more" to={to} aria-label={`${ui.readArticle}: ${entry.title}`}>{ui.readArticle}</Link>}
    </article>
  );
}

function Empty() {
  const { site, ui } = useContent();
  return (
    <p className="j-empty">
      {ui.empty}{' '}
      <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram</a>.
    </p>
  );
}

export function JournalList({ limit, filterable = false }) {
  const content = useContent();
  const { journalTypes, ui } = content;
  const visible = visibleEntries(content);
  const [type, setType] = useState('todos');
  const types = Object.entries(journalTypes).filter(([key]) => visible.some((e) => e.type === key));
  const entries = visible.filter((e) => type === 'todos' || e.type === type).slice(0, limit);
  return (
    <>
      {filterable && (
        <div className="j-filter" role="group" aria-label={ui.filter}>
          {[['todos', ui.all], ...types].map(([key, label]) => (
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
