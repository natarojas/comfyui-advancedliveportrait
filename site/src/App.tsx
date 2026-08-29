import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollManager } from './components/ScrollManager';

// Cada rota vira um pedaço separado do bundle: a home não carrega o código
// das páginas de procedimento, e vice-versa.
const Home = lazy(() => import('./pages/Home'));
const Procedimento = lazy(() => import('./pages/Procedimento'));
const PoliticaPrivacidade = lazy(() => import('./pages/PoliticaPrivacidade'));
const NaoEncontrado = lazy(() => import('./pages/NaoEncontrado'));

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <ScrollManager />
      <Header />

      <main id="conteudo">
        <Suspense fallback={<div style={{ minHeight: '60svh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/procedimentos/:slug" element={<Procedimento />} />
            <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
            <Route path="*" element={<NaoEncontrado />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
