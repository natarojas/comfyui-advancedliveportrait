import { clinica, linkWhatsApp, pendente } from '../data/clinica';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="container hero__grid">
        <div>
          <p className="eyebrow">
            {clinica.endereco.cidade} · {clinica.endereco.uf}
          </p>

          <h1 id="hero-titulo" className="hero__title">
            Reabilitação oral e <em>estética</em> com planejamento individual
          </h1>

          <p className="hero__lead">
            Implantes, próteses sobre implante, lentes de contato dentais e procedimentos
            periodontais. Cada tratamento começa por um diagnóstico completo e por um plano
            apresentado antes de qualquer procedimento.
          </p>

          <div className="cluster">
            <a className="btn btn--primary" href={linkWhatsApp()}>
              <Icon name="agenda" className="btn__icon" />
              Agendar avaliação
            </a>
            <a className="btn btn--outline" href="#procedimentos">
              Ver procedimentos
            </a>
          </div>

          <p style={{ marginTop: 'var(--space-l)', fontSize: 'var(--step--1)' }}>
            {clinica.nomeCompleto}
            {pendente(clinica.cro) ? '' : ` · ${clinica.cro}`}
          </p>
        </div>

        <div className="hero__media">
          {/*
            Espaço reservado para a fotografia profissional da Dra. Laerti no
            consultório — retrato vertical, luz natural, fundo claro, na linha
            dos moodboards. Ao receber a foto, troque o bloco abaixo por:
              <img src="/dra-laerti.jpg" alt="Dra. Laerti A. Souza" width="800" height="1000"
                   fetchPriority="high" />
          */}
          <div className="arch">
            <div className="arch__ornament" />
            <p className="arch__placeholder">
              Espaço reservado para o retrato profissional — formato vertical, luz natural
            </p>
          </div>

          <div className="hero__badge">
            <strong>Atendimento com hora marcada</strong>
            <span>Bairro Colibri</span>
          </div>
        </div>
      </div>
    </section>
  );
}
