import { Accordion } from '../components/Accordion';
import { ContactForm } from '../components/ContactForm';
import { CtaBand } from '../components/CtaBand';
import { Hero } from '../components/Hero';
import { Icon } from '../components/Icon';
import { MapCard } from '../components/MapCard';
import { ProcedureCard } from '../components/ProcedureCard';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { TrustBar } from '../components/TrustBar';
import { clinica } from '../data/clinica';
import { faqGeral } from '../data/faq';
import { procedimentosDestaque, procedimentosSecundarios } from '../data/procedimentos';
import { schemaConsultorio, schemaFaq } from '../data/schema';

const JORNADA = [
  {
    titulo: 'Avaliação',
    texto:
      'Exame clínico, histórico de saúde e exames de imagem quando indicados. É aqui que o caso é compreendido por inteiro.',
  },
  {
    titulo: 'Planejamento',
    texto:
      'Definição das etapas, da sequência e dos prazos. O plano é apresentado e discutido antes de qualquer procedimento.',
  },
  {
    titulo: 'Execução',
    texto:
      'Os procedimentos acontecem na ordem planejada, com provas e ajustes ao longo do caminho.',
  },
  {
    titulo: 'Manutenção',
    texto:
      'Retornos periódicos para preservar o que foi reabilitado e acompanhar a saúde da gengiva e dos implantes.',
  },
];

const ESTRUTURA = [
  'Tomografia e radiografias para diagnóstico por imagem',
  'Planejamento estético com registro fotográfico e modelos',
  'Laserterapia como recurso auxiliar no pós-operatório',
  'Protocolos de biossegurança em todos os procedimentos',
];

export default function Home() {
  return (
    <>
      <Seo
        titulo={`${clinica.nomeCompleto} em ${clinica.endereco.cidade}`}
        descricao="Consultório de odontologia especializado em reabilitação oral e estética em Campo Grande/MS: implantes, próteses sobre implante, lentes de contato dentais, plástica periodontal e clareamento."
        caminho="/"
        jsonLd={[schemaConsultorio(), schemaFaq(faqGeral)]}
      />

      <Hero />
      <TrustBar />

      {/* ---------------------------------------------------- Procedimentos */}
      <section className="section" id="procedimentos" aria-labelledby="t-procedimentos">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Procedimentos em destaque</p>
            <h2 id="t-procedimentos">Tratamentos que devolvem função e harmonia</h2>
            <p>
              Cada procedimento tem indicação própria, definida a partir da avaliação. Toque em
              um deles para entender o que é, para quem é indicado e como funciona.
            </p>
          </Reveal>

          <Reveal className="grid">
            {procedimentosDestaque.map((p) => (
              <ProcedureCard key={p.slug} procedimento={p} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- Jornada */}
      <section className="section section--sand" id="jornada" aria-labelledby="t-jornada">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">A jornada da reabilitação oral</p>
            <h2 id="t-jornada">Do diagnóstico à manutenção</h2>
            <p>
              A reabilitação oral não é um procedimento isolado: é um planejamento que organiza
              vários tratamentos em uma sequência lógica.
            </p>
          </Reveal>

          <Reveal className="steps">
            {JORNADA.map((etapa) => (
              <div className="steps__item" key={etapa.titulo}>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- Sobre */}
      <section className="section" id="sobre" aria-labelledby="t-sobre">
        <div className="container split">
          <Reveal>
            {/*
              Espaço reservado para o retrato da Dra. Laerti em ambiente de
              trabalho. Substitua por:
                <img src="/dra-laerti-consultorio.jpg" alt="Dra. Laerti A. Souza em atendimento"
                     width="800" height="800" loading="lazy" />
            */}
            <div className="arch arch--wide">
              <div className="arch__ornament" />
              <p className="arch__placeholder">
                Espaço reservado para foto da profissional em ambiente de trabalho
              </p>
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow">Sobre</p>
            <h2 id="t-sobre">{clinica.nome}</h2>
            <p style={{ marginTop: 'var(--space-m)', fontSize: 'var(--step-1)', fontWeight: 300 }}>
              {clinica.sobre.resumo}
            </p>

            <h3 style={{ marginTop: 'var(--space-l)', marginBottom: 'var(--space-s)' }}>
              Formação
            </h3>
            <ul className="list-check" role="list">
              {clinica.sobre.formacao.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------- Outros procedimentos */}
      <section className="section section--surface" aria-labelledby="t-outros">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Também realizamos</p>
            <h2 id="t-outros">Outros procedimentos</h2>
          </Reveal>

          <Reveal className="grid">
            {procedimentosSecundarios.map((p) => (
              <div className="card" key={p.nome}>
                <span className="card__icon">
                  <Icon name={p.icone} />
                </span>
                <h3 className="card__title">{p.nome}</h3>
                <p>{p.descricao}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Estrutura */}
      <section className="section" aria-labelledby="t-estrutura">
        <div className="container split split--reverse">
          <Reveal>
            <p className="eyebrow">Estrutura e tecnologia</p>
            <h2 id="t-estrutura">Recursos que apoiam o diagnóstico</h2>
            <p style={{ marginTop: 'var(--space-m)', marginBottom: 'var(--space-l)' }}>
              A tecnologia entra a serviço do planejamento: quanto melhor o diagnóstico, mais
              previsível fica a sequência do tratamento.
            </p>
            <ul className="list-check" role="list">
              {ESTRUTURA.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            {/* Espaço reservado para foto do consultório — ambiente claro,
                na linha dos moodboards. */}
            <div className="arch arch--wide">
              <div className="arch__ornament" />
              <p className="arch__placeholder">
                Espaço reservado para foto do consultório
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section className="section section--sand" id="faq" aria-labelledby="t-faq">
        <div className="container container--narrow">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2 id="t-faq">Perguntas que costumamos receber</h2>
          </Reveal>

          <Reveal>
            <Accordion itens={faqGeral} />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ Localização */}
      <section className="section" id="localizacao" aria-labelledby="t-localizacao">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Localização</p>
            <h2 id="t-localizacao">
              {clinica.endereco.cidade} · Bairro {clinica.endereco.bairro}
            </h2>
          </Reveal>

          <Reveal>
            <MapCard />
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- Contato */}
      <section className="section section--surface" id="contato" aria-labelledby="t-contato">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Contato</p>
            <h2 id="t-contato">Agende a sua avaliação</h2>
            <p style={{ marginTop: 'var(--space-m)' }}>
              Preencha os campos e a mensagem é aberta já preenchida no WhatsApp. Se preferir,
              fale diretamente pelos canais do rodapé.
            </p>
            <p style={{ marginTop: 'var(--space-m)', fontSize: 'var(--step--1)' }}>
              Os dados enviados são usados apenas para responder a este contato. Nada é
              compartilhado com terceiros.
            </p>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <CtaBand />
          </Reveal>
        </div>
      </section>
    </>
  );
}
