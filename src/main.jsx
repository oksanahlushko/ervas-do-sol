import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Site from './jardim/index.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Site />
  </BrowserRouter>,
);
