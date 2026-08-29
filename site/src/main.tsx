import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

// O rascunho publicado em arquivo único é servido de uma URL que não conhece
// as rotas do site, então ali o roteamento acontece em memória. No site
// publicado, as rotas são de verdade e aparecem na barra de endereços.
const Router = __SINGLEFILE__ ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
