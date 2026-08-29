import type { PerguntaResposta } from '../data/procedimentos';

/**
 * Acordeão sobre <details>/<summary> nativos: abre e fecha sem JavaScript,
 * já é anunciado corretamente por leitores de tela e é operável por teclado
 * sem nenhum tratamento extra.
 */
export function Accordion({ itens }: { itens: PerguntaResposta[] }) {
  return (
    <div className="accordion">
      {itens.map((item) => (
        <details className="accordion__item" key={item.pergunta}>
          <summary>{item.pergunta}</summary>
          <div className="accordion__panel">
            <p>{item.resposta}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
