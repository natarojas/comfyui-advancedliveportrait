import { Link, useParams } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icon';
import { ProcedureCard } from '../components/ProcedureCard';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { buscarProcedimento, procedimentosDestaque } from '../data/procedimentos';
import { schemaFaq, schemaProcedimento, schemaTrilha } from '../data/schema';
import NaoEncontrado from './NaoEncontrado';

/**
 * Template único das nove páginas de procedimento. Todo o conteúdo vem de
 * src/data/procedimentos.ts — acrescentar um procedimento novo àquele arquivo
 * cria a página, o cartão na home e os dados estruturados de uma só vez.
 */
export default function Procedimento() {
  const { slug } = useParams();
  const procedimento = buscarProcedimento(slug);

  if (!procedimento) return <NaoEncontrado />;

  const relacionados = procedimento.relacionados
    .map((s) => procedimentosDestaque.find((p) => p.slug === s))
    .filter((p) => p !== undefined);

  return (
    <>
      <Seo
        titulo={procedimento.nome}
        descricao={procedimento.resumo}
        caminho={`/procedimentos/${procedimento.slug}`}
        jsonLd={[
          schemaProcedimento(procedimento),
          schemaFaq(procedimento.faq),
          schemaTrilha([
            { nome: 'Início', caminho: '/' },
            { nome: 'Procedimentos', caminho: '/#procedimentos' },
            { nome: procedimento.nome, caminho: `/procedimentos/${procedimento.slug}` },
          ]),
        ]}
      />

      {/* ---------------------------------------------------------- Topo */}
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Trilha de navegação">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Início</Link>
              </li>
              <li>
                <Link to="/#procedimentos">Procedimentos</Link>
              </li>
              <li aria-current="page">{procedimento.nome}</li>
            </ol>
          </nav>

          <div className="split">
            <div>
              <span className="card__icon" style={{ marginBottom: 'var(--space-m)' }}>
                <Icon name={procedimento.icone} />
              </span>
              <h1>{procedimento.nome}</h1>
              <p style={{ marginTop: 'var(--space-m)', fontSize: 'var(--step-1)', fontWeight: 300 }}>
                {procedimento.chamada}
              </p>
            </div>

            <div>
              {/* Espaço reservado para uma imagem do procedimento — ambiente
                  clínico ou detalhe do trabalho, nunca "antes e depois", que a
                  Res. CFO-196/2019 veda. */}
              <div className="arch arch--wide">
                <div className="arch__ornament" />
                <p className="arch__placeholder">
                  Espaço reservado para imagem ilustrativa do procedimento
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Conteúdo */}
      <section className="section">
        <div className="container container--narrow prose">
          <Reveal>
            <h2>O que é</h2>
            {procedimento.oQueE.map((paragrafo) => (
              <p key={paragrafo.slice(0, 40)} style={{ maxWidth: 'none' }}>
                {paragrafo}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <h2>Quando é indicado</h2>
            <ul className="list-check" role="list">
              {procedimento.indicacoes.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="callout" style={{ marginTop: 'var(--space-l)' }}>
              <p>
                A indicação é sempre individual. Esta lista descreve situações comuns, não
                substitui a avaliação clínica e não garante que o procedimento seja adequado ao
                seu caso.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- Etapas */}
      <section className="section section--sand">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Como funciona</p>
            <h2>Etapas do tratamento</h2>
          </Reveal>

          <Reveal className="steps">
            {procedimento.etapas.map((etapa) => (
              <div className="steps__item" key={etapa.titulo}>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Cuidados */}
      <section className="section">
        <div className="container container--narrow">
          <Reveal className="section-head">
            <p className="eyebrow">Depois do procedimento</p>
            <h2>Cuidados e manutenção</h2>
          </Reveal>

          <Reveal>
            <ul className="list-check" role="list">
              {procedimento.cuidados.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQ */}
      <section className="section section--surface">
        <div className="container container--narrow">
          <Reveal className="section-head">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2>Sobre {procedimento.nome.toLowerCase()}</h2>
          </Reveal>

          <Reveal>
            <Accordion itens={procedimento.faq} />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------- Relacionados */}
      {relacionados.length > 0 && (
        <section className="section" aria-labelledby="t-relacionados">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Veja também</p>
              <h2 id="t-relacionados">Procedimentos relacionados</h2>
            </Reveal>

            <Reveal className="grid">
              {relacionados.map((p) => (
                <ProcedureCard key={p.slug} procedimento={p} />
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <CtaBand
              titulo={`Avaliação para ${procedimento.nome.toLowerCase()}`}
              texto="A indicação depende do exame clínico e, em muitos casos, de exames de imagem. Agende uma avaliação para entender as opções para o seu caso."
              mensagem={`Olá! Gostaria de agendar uma avaliação sobre ${procedimento.nome}.`}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
