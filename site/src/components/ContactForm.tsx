import { useActionState, useId } from 'react';
import { clinica, linkEmail, pendente } from '../data/clinica';
import { procedimentosDestaque } from '../data/procedimentos';
import { Icon } from './Icon';

interface EstadoFormulario {
  status: 'inicial' | 'erro' | 'enviado' | 'sem-canal';
  mensagem: string;
  /** Erros por campo, para ligar cada mensagem ao seu input. */
  erros: Record<string, string>;
  /** Texto montado, exibido quando ainda não há canal de contato configurado. */
  rascunho?: string;
}

const ESTADO_INICIAL: EstadoFormulario = { status: 'inicial', mensagem: '', erros: {} };

/**
 * Envio da mensagem.
 *
 * O rascunho não tem back-end: a mensagem é montada e aberta no WhatsApp, que
 * é o canal usual de agendamento. Para trocar por um endpoint real (Resend,
 * Formspree, função serverless), basta reescrever o corpo desta função — o
 * componente não muda.
 */
function enviarContato(
  _anterior: EstadoFormulario,
  dados: FormData,
): EstadoFormulario {
  const nome = String(dados.get('nome') ?? '').trim();
  const telefone = String(dados.get('telefone') ?? '').trim();
  const procedimento = String(dados.get('procedimento') ?? '').trim();
  const mensagem = String(dados.get('mensagem') ?? '').trim();
  const consentimento = dados.get('consentimento') === 'on';

  const erros: Record<string, string> = {};
  if (nome.length < 2) erros.nome = 'Informe seu nome.';
  if (telefone.replace(/\D/g, '').length < 10)
    erros.telefone = 'Informe um telefone com DDD, apenas números ou com formatação.';
  if (!consentimento) erros.consentimento = 'É preciso autorizar o contato para enviar.';

  if (Object.keys(erros).length > 0) {
    return { status: 'erro', mensagem: 'Revise os campos destacados.', erros };
  }

  const texto = [
    `Olá! Meu nome é ${nome}.`,
    procedimento ? `Tenho interesse em: ${procedimento}.` : null,
    mensagem || null,
    `Telefone para contato: ${telefone}.`,
  ]
    .filter(Boolean)
    .join('\n');

  const { whatsapp } = clinica.contato;
  const email = linkEmail();

  if (!pendente(whatsapp)) {
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`,
      '_blank',
      'noopener,noreferrer',
    );
    return {
      status: 'enviado',
      mensagem: 'Abrimos o WhatsApp com a sua mensagem pronta. É só enviar.',
      erros: {},
    };
  }

  if (email) {
    window.location.href = `${email}?subject=${encodeURIComponent(
      'Contato pelo site',
    )}&body=${encodeURIComponent(texto)}`;
    return {
      status: 'enviado',
      mensagem: 'Abrimos o seu aplicativo de e-mail com a mensagem pronta.',
      erros: {},
    };
  }

  // Rascunho: nenhum canal foi configurado ainda em src/data/clinica.ts.
  return {
    status: 'sem-canal',
    mensagem:
      'Este é um rascunho: o WhatsApp e o e-mail ainda não foram configurados. A mensagem ficaria assim:',
    erros: {},
    rascunho: texto,
  };
}

export function ContactForm() {
  const [estado, acao, enviando] = useActionState(enviarContato, ESTADO_INICIAL);
  const id = useId();

  const campo = (nome: string) => ({
    'aria-invalid': estado.erros[nome] ? true : undefined,
    'aria-describedby': estado.erros[nome] ? `${id}-${nome}-erro` : undefined,
  });

  return (
    <form className="form" action={acao} noValidate>
      <div className="field" data-invalid={Boolean(estado.erros.nome)}>
        <label htmlFor={`${id}-nome`}>Nome</label>
        <input id={`${id}-nome`} name="nome" type="text" autoComplete="name" {...campo('nome')} />
        {estado.erros.nome && (
          <span className="field__error" id={`${id}-nome-erro`}>
            {estado.erros.nome}
          </span>
        )}
      </div>

      <div className="field" data-invalid={Boolean(estado.erros.telefone)}>
        <label htmlFor={`${id}-telefone`}>Telefone com DDD</label>
        <input
          id={`${id}-telefone`}
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(67) 99999-8888"
          {...campo('telefone')}
        />
        {estado.erros.telefone && (
          <span className="field__error" id={`${id}-telefone-erro`}>
            {estado.erros.telefone}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor={`${id}-procedimento`}>Procedimento de interesse</label>
        <select id={`${id}-procedimento`} name="procedimento" defaultValue="">
          <option value="">Ainda não sei / quero uma avaliação</option>
          {procedimentosDestaque.map((p) => (
            <option key={p.slug} value={p.nome}>
              {p.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor={`${id}-mensagem`}>Mensagem</label>
        <textarea
          id={`${id}-mensagem`}
          name="mensagem"
          rows={4}
          placeholder="Conte brevemente o que você gostaria de avaliar."
        />
        <span className="hint">Opcional.</span>
      </div>

      <div className="field" data-invalid={Boolean(estado.erros.consentimento)}>
        <label className="form__consent" htmlFor={`${id}-consentimento`}>
          <input
            id={`${id}-consentimento`}
            name="consentimento"
            type="checkbox"
            {...campo('consentimento')}
          />
          <span>
            Autorizo o contato por telefone, WhatsApp ou e-mail para tratar deste
            atendimento, conforme a política de privacidade.
          </span>
        </label>
        {estado.erros.consentimento && (
          <span className="field__error" id={`${id}-consentimento-erro`}>
            {estado.erros.consentimento}
          </span>
        )}
      </div>

      {/* role="status" faz o leitor de tela anunciar o resultado sem roubar o foco. */}
      <div role="status" aria-live="polite">
        {estado.mensagem && (
          <p className="form__status">
            {estado.mensagem}
            {estado.rascunho && (
              <>
                <br />
                <br />
                <span style={{ whiteSpace: 'pre-line' }}>{estado.rascunho}</span>
              </>
            )}
          </p>
        )}
      </div>

      <div>
        <button type="submit" className="btn btn--primary" disabled={enviando}>
          <Icon name="whatsapp" className="btn__icon" />
          {enviando ? 'Enviando…' : 'Enviar mensagem'}
        </button>
      </div>
    </form>
  );
}
