import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Site from './jardim/index.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Site />
  </BrowserRouter>,
);

// Vercel Web Analytics: conta visitas sem cookies. Só no site publicado.
// Ligar e ver os números na Vercel, no separador Analytics do projeto.
if (import.meta.env.PROD) {
  window.va ??= (...args) => { (window.vaq ??= []).push(args); };
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  document.head.append(script);
}
