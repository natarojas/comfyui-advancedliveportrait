import { clinica, enderecoCompleto, linkMapa, linkWhatsApp, pendente } from '../data/clinica';
import { Icon } from './Icon';

export function MapCard() {
  const consulta = encodeURIComponent(enderecoCompleto());

  return (
    <div className="map-card">
      <div className="map-card__info">
        <h3 style={{ marginBottom: 'var(--space-m)' }}>Onde ficamos</h3>

        <dl style={{ margin: 0 }}>
          {/* Cada par rótulo/valor fica em um <div> agrupador com <dt> e <dd>
              como filhos diretos — é a única estrutura que o HTML aceita dentro
              de um <dl>. O ícone vai dentro do <dt>. */}
          <div className="info-row">
            <dt>
              <Icon name="local" />
              Endereço
            </dt>
            <dd>{enderecoCompleto()}</dd>
          </div>

          <div className="info-row">
            <dt>
              <Icon name="relogio" />
              Horários
            </dt>
            {clinica.horarios.map((h) => (
              <dd key={h.dias}>
                {h.dias} — {h.horario}
              </dd>
            ))}
          </div>

          {!pendente(clinica.contato.telefoneExibicao) && (
            <div className="info-row">
              <dt>
                <Icon name="telefone" />
                Telefone
              </dt>
              <dd>{clinica.contato.telefoneExibicao}</dd>
            </div>
          )}
        </dl>

        <div className="cluster" style={{ marginTop: 'var(--space-l)' }}>
          <a className="btn btn--primary btn--sm" href={linkWhatsApp()}>
            <Icon name="whatsapp" className="btn__icon" />
            Falar no WhatsApp
          </a>
          <a
            className="btn btn--outline btn--sm"
            href={linkMapa()}
            target="_blank"
            rel="noreferrer noopener"
          >
            Abrir no Google Maps
          </a>
        </div>
      </div>

      <div className="map-card__figure">
        {/* No build de arquivo único (rascunho publicado) o sandbox bloqueia
            iframes externos, então o mapa vira um cartão com link. No site
            publicado, o mapa é embutido normalmente. */}
        {__SINGLEFILE__ ? (
          <a className="map-pin" href={linkMapa()} target="_blank" rel="noreferrer noopener">
            <Icon name="local" />
            <strong>{clinica.endereco.logradouro}</strong>
            <span>
              Bairro {clinica.endereco.bairro} · {clinica.endereco.cidade}/{clinica.endereco.uf}
            </span>
            <span style={{ textDecoration: 'underline' }}>Ver no Google Maps</span>
          </a>
        ) : (
          <iframe
            title={`Mapa com a localização do consultório: ${enderecoCompleto()}`}
            src={`https://maps.google.com/maps?q=${consulta}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>
    </div>
  );
}
