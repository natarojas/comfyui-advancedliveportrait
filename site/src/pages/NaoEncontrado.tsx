import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export default function NaoEncontrado() {
  return (
    <>
      <Seo
        titulo="Página não encontrada"
        descricao="A página procurada não existe ou foi movida."
        caminho="/404"
      />

      <section className="section" style={{ paddingBlock: 'var(--space-3xl)' }}>
        <div className="container container--narrow text-center">
          <p className="eyebrow">Erro 404</p>
          <h1>Não encontramos esta página</h1>
          <p style={{ marginInline: 'auto', marginTop: 'var(--space-m)' }}>
            O endereço acessado não existe ou foi movido. Você pode voltar ao início ou ver a
            lista de procedimentos.
          </p>
          <div
            className="cluster"
            style={{ justifyContent: 'center', marginTop: 'var(--space-l)' }}
          >
            <Link className="btn btn--primary" to="/">
              Voltar ao início
            </Link>
            <Link className="btn btn--outline" to="/#procedimentos">
              Ver procedimentos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
