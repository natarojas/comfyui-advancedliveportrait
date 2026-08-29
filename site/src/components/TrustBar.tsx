import { Icon, type NomeIcone } from './Icon';

const ITENS: { icone: NomeIcone; titulo: string; texto: string }[] = [
  {
    icone: 'documento',
    titulo: 'Diagnóstico antes do tratamento',
    texto: 'Exame clínico, imagens e histórico de saúde antes de qualquer indicação.',
  },
  {
    icone: 'reabilitacao',
    titulo: 'Plano apresentado por etapas',
    texto: 'Sequência, prazos e alternativas discutidos antes do início.',
  },
  {
    icone: 'prevencao',
    titulo: 'Acompanhamento continuado',
    texto: 'Manutenções e revisões programadas depois da conclusão.',
  },
];

export function TrustBar() {
  return (
    <section className="container" aria-labelledby="t-trustbar">
      {/* Sem este h2 os h3 abaixo viriam direto do h1 da hero, pulando um nível
          da hierarquia de cabeçalhos. */}
      <h2 id="t-trustbar" className="visually-hidden">
        Como os atendimentos são conduzidos
      </h2>
      <div className="trustbar">
        {ITENS.map((item) => (
          <div className="trustbar__item" key={item.titulo}>
            <span className="trustbar__icon">
              <Icon name={item.icone} />
            </span>
            <div>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
