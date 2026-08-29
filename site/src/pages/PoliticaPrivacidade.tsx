import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { clinica, enderecoCompleto, linkEmail, pendente } from '../data/clinica';

/**
 * Política de privacidade — LGPD (Lei 13.709/2018).
 *
 * ATENÇÃO: este texto é um ponto de partida para o rascunho, não uma peça
 * jurídica revisada. Antes de publicar, submeta-o à revisão de um profissional
 * do direito e ajuste os trechos conforme as ferramentas realmente usadas
 * (analytics, pixel de anúncios, agenda on-line, chat).
 */
export default function PoliticaPrivacidade() {
  const email = linkEmail();

  return (
    <>
      <Seo
        titulo="Política de privacidade"
        descricao="Como os dados pessoais enviados por este site são coletados, usados e protegidos, conforme a Lei Geral de Proteção de Dados."
        caminho="/politica-de-privacidade"
      />

      <section className="page-hero">
        <div className="container container--narrow">
          <nav aria-label="Trilha de navegação">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Início</Link>
              </li>
              <li aria-current="page">Política de privacidade</li>
            </ol>
          </nav>
          <h1>Política de privacidade</h1>
          <p style={{ marginTop: 'var(--space-m)' }}>
            Esta política explica como os dados pessoais informados neste site são tratados,
            conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow prose">
          <Reveal>
            <div className="callout">
              <p>
                <strong>Rascunho.</strong> Este texto é um modelo inicial e precisa de revisão
                jurídica antes da publicação, além de ajustes conforme as ferramentas
                efetivamente utilizadas no site.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <h2>Quem trata os seus dados</h2>
            <p style={{ maxWidth: 'none' }}>
              {clinica.nomeCompleto}, inscrita no CNPJ {clinica.cnpj}, com endereço em{' '}
              {enderecoCompleto()}, é a controladora dos dados pessoais coletados por este site.
            </p>
          </Reveal>

          <Reveal>
            <h2>Quais dados coletamos</h2>
            <p style={{ maxWidth: 'none' }}>
              Coletamos apenas o que você informa voluntariamente no formulário de contato: nome,
              telefone, procedimento de interesse e o conteúdo da mensagem. O site não exige
              cadastro nem coleta dados de saúde pela internet — informações clínicas são
              tratadas presencialmente, no prontuário.
            </p>
          </Reveal>

          <Reveal>
            <h2>Para que usamos</h2>
            <p style={{ maxWidth: 'none' }}>
              Os dados são usados exclusivamente para responder ao seu contato e organizar o
              agendamento. A base legal é o seu consentimento, manifestado ao marcar a caixa de
              autorização antes do envio.
            </p>
          </Reveal>

          <Reveal>
            <h2>Com quem compartilhamos</h2>
            <p style={{ maxWidth: 'none' }}>
              Não vendemos, alugamos nem compartilhamos dados pessoais com terceiros para fins
              comerciais. O envio do formulário abre uma conversa no WhatsApp ou no seu
              aplicativo de e-mail, e o conteúdo transita pelo serviço que você utilizar,
              sujeito à política de privacidade dele.
            </p>
          </Reveal>

          <Reveal>
            <h2>Por quanto tempo guardamos</h2>
            <p style={{ maxWidth: 'none' }}>
              As mensagens de contato são mantidas pelo tempo necessário ao atendimento. Registros
              clínicos seguem os prazos próprios da legislação e das normas do Conselho Federal
              de Odontologia.
            </p>
          </Reveal>

          <Reveal>
            <h2>Cookies</h2>
            <p style={{ maxWidth: 'none' }}>
              Este site não utiliza cookies de rastreamento ou de publicidade. Caso ferramentas
              de análise de audiência venham a ser adotadas, esta política será atualizada e o
              aviso correspondente passará a ser exibido.
            </p>
          </Reveal>

          <Reveal>
            <h2>Os seus direitos</h2>
            <p style={{ maxWidth: 'none' }}>
              Você pode solicitar a confirmação do tratamento, o acesso, a correção, a
              portabilidade, a anonimização ou a exclusão dos seus dados, além de revogar o
              consentimento a qualquer momento. Para exercer esses direitos, entre em contato
              pelos canais indicados no rodapé
              {email ? (
                <>
                  {' '}
                  ou pelo e-mail <a className="link" href={email}>{clinica.contato.email}</a>
                </>
              ) : null}
              .
            </p>
            {pendente(clinica.contato.email) && (
              <p style={{ maxWidth: 'none', fontStyle: 'italic' }}>
                Rascunho: informe um e-mail de contato em <code>src/data/clinica.ts</code> para
                que este canal apareça aqui.
              </p>
            )}
          </Reveal>

          <Reveal>
            <h2>Segurança</h2>
            <p style={{ maxWidth: 'none' }}>
              Adotamos medidas técnicas e administrativas razoáveis para proteger os dados
              tratados. Nenhum sistema é totalmente imune a incidentes; havendo um evento
              relevante, os titulares afetados e a autoridade competente serão comunicados nos
              termos da lei.
            </p>
          </Reveal>

          <Reveal>
            <h2>Atualizações</h2>
            <p style={{ maxWidth: 'none' }}>
              Esta política pode ser revisada. A versão vigente é sempre a publicada nesta
              página.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
