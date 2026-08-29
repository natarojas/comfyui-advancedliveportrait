import { Link } from 'react-router-dom';
import {
  clinica,
  enderecoCompleto,
  linkEmail,
  linkInstagram,
  linkWhatsApp,
  pendencias,
  pendente,
} from '../data/clinica';
import { procedimentosDestaque } from '../data/procedimentos';
import { Icon } from './Icon';

export function Footer() {
  const instagram = linkInstagram();
  const email = linkEmail();
  const faltando = pendencias();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h2 className="logo__name" style={{ fontSize: 'var(--step-1)' }}>
              {clinica.nome}
            </h2>
            <p style={{ marginTop: 'var(--space-2xs)', marginBottom: 'var(--space-m)' }}>
              {clinica.especialidade}
            </p>
            <p>{enderecoCompleto()}</p>
          </div>

          <nav aria-labelledby="rodape-procedimentos">
            <h3 id="rodape-procedimentos">Procedimentos</h3>
            <ul role="list" className="stack" style={{ padding: 0 }}>
              {procedimentosDestaque.map((p) => (
                <li key={p.slug} style={{ marginTop: 'var(--space-2xs)' }}>
                  <Link to={`/procedimentos/${p.slug}`}>{p.nome}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Contato</h3>
            <ul role="list" style={{ padding: 0, display: 'grid', gap: 'var(--space-2xs)' }}>
              <li>
                <a href={linkWhatsApp()} className="cluster" style={{ gap: 'var(--space-2xs)' }}>
                  <Icon name="whatsapp" style={{ width: 17, height: 17 }} />
                  {pendente(clinica.contato.telefoneExibicao)
                    ? 'WhatsApp'
                    : clinica.contato.telefoneExibicao}
                </a>
              </li>
              {email && (
                <li>
                  <a href={email} className="cluster" style={{ gap: 'var(--space-2xs)' }}>
                    <Icon name="email" style={{ width: 17, height: 17 }} />
                    {clinica.contato.email}
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="cluster"
                    style={{ gap: 'var(--space-2xs)' }}
                  >
                    <Icon name="instagram" style={{ width: 17, height: 17 }} />@
                    {clinica.contato.instagram}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3>Horários</h3>
            <ul role="list" style={{ padding: 0, display: 'grid', gap: 'var(--space-2xs)' }}>
              {clinica.horarios.map((h) => (
                <li key={h.dias}>
                  {h.dias}
                  <br />
                  <span style={{ color: 'var(--sand-400)' }}>{h.horario}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Aviso exibido apenas enquanto o rascunho tiver dados por preencher.
            Quando pendencias() ficar vazia, ele desaparece sozinho. */}
        {faltando.length > 0 && (
          <div className="draft-notice">
            <strong>Rascunho — dados pendentes</strong>
            <p style={{ color: 'inherit', marginBottom: 'var(--space-2xs)' }}>
              Preencha em <code>src/data/clinica.ts</code> antes de publicar:
            </p>
            <ul>
              {faltando.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="footer__legal">
          <p>
            {clinica.nomeCompleto} · CNPJ {clinica.cnpj}
            <br />
            Responsável técnica: {clinica.nome}
            {pendente(clinica.cro) ? ' · CRO-MS a informar' : ` · ${clinica.cro}`}
            <br />
            Conteúdo de caráter informativo, sem garantia de resultado. Resultados variam de
            paciente para paciente e dependem de avaliação individual.
          </p>
          <p>
            <Link to="/politica-de-privacidade">Política de privacidade</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
