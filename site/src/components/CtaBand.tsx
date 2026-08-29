import { Link } from 'react-router-dom';
import { linkWhatsApp } from '../data/clinica';
import { Icon } from './Icon';

interface CtaBandProps {
  titulo?: string;
  texto?: string;
  /** Mensagem já preenchida na conversa do WhatsApp. */
  mensagem?: string;
}

export function CtaBand({
  titulo = 'Vamos avaliar o seu caso',
  texto = 'A consulta de avaliação é o ponto de partida: a partir dela é montado o plano de tratamento, com etapas e prazos, apresentado antes de qualquer procedimento.',
  mensagem,
}: CtaBandProps) {
  return (
    <div className="cta-band">
      <h2 style={{ marginBottom: 'var(--space-s)' }}>{titulo}</h2>
      <p>{texto}</p>
      <div className="cluster" style={{ justifyContent: 'center' }}>
        <a className="btn btn--dark" href={linkWhatsApp(mensagem)}>
          <Icon name="whatsapp" className="btn__icon" />
          Agendar pelo WhatsApp
        </a>
        <Link className="btn btn--outline" to="/#contato">
          Enviar uma mensagem
        </Link>
      </div>
    </div>
  );
}
