import { Link } from 'react-router-dom';
import type { Procedimento } from '../data/procedimentos';
import { Icon } from './Icon';

export function ProcedureCard({ procedimento }: { procedimento: Procedimento }) {
  return (
    <article className="card">
      <span className="card__icon">
        <Icon name={procedimento.icone} />
      </span>

      <h3 className="card__title">
        {/* O ::after do link cobre o cartão inteiro, ampliando a área de toque
            sem aninhar elementos interativos. */}
        <Link to={`/procedimentos/${procedimento.slug}`} className="card__link">
          {procedimento.nome}
        </Link>
      </h3>

      <p>{procedimento.resumo}</p>

      <span className="card__more" aria-hidden="true">
        Saiba mais
        <Icon name="seta" />
      </span>
    </article>
  );
}
