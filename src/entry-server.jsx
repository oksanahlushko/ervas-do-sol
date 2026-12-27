// Usado só no build: transforma cada página em HTML pronto a ler pelos motores de busca.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Site from './jardim/index.jsx';

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <Site />
    </StaticRouter>,
  );
