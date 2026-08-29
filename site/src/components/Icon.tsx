/* ============================================================================
   Conjunto de ícones em SVG inline.
   ----------------------------------------------------------------------------
   Feitos à mão em vez de importar uma biblioteca: são poucos, herdam a cor do
   contexto (`currentColor`), não acrescentam nenhuma dependência e mantêm o
   build de preview em arquivo único bem pequeno.

   Por padrão são decorativos (`aria-hidden`). Quando um ícone carrega o único
   significado do elemento, passe `title` — ele vira uma imagem com nome
   acessível.
   ========================================================================== */

import type { CSSProperties, ReactNode } from 'react';

export type NomeIcone =
  // Procedimentos
  | 'protocolo'
  | 'protese'
  | 'lente'
  | 'implante'
  | 'gengiva'
  | 'enxerto'
  | 'manutencao'
  | 'reabilitacao'
  | 'clareamento'
  | 'coroa'
  | 'estetica'
  | 'extracao'
  | 'prevencao'
  | 'laser'
  | 'osso'
  // Interface
  | 'menu'
  | 'fechar'
  | 'seta'
  | 'check'
  | 'whatsapp'
  | 'instagram'
  | 'email'
  | 'telefone'
  | 'local'
  | 'relogio'
  | 'agenda'
  | 'documento';

const TOOTH =
  'M12 2.5c-3.4 0-5.8 2-5.8 5.3 0 2.4.8 3.9 1.4 6 .5 1.8.6 4.2 1.5 5.1.9.9 1.7-.6 2-2.1.3-1.5.4-2.7.9-2.7s.6 1.2.9 2.7c.3 1.5 1.1 3 2 2.1.9-.9 1-3.3 1.5-5.1.6-2.1 1.4-3.6 1.4-6 0-3.3-2.4-5.3-5.8-5.3Z';

/** Cada entrada é o miolo do <svg viewBox="0 0 24 24">. */
const CAMINHOS: Record<NomeIcone, ReactNode> = {
  // --- Procedimentos -------------------------------------------------------
  protocolo: (
    <>
      <path d="M3 10a9 9 0 0 1 18 0" />
      <path d="M7 13v6M12 13v6M17 13v6" />
      <path d="M4 10h16" />
    </>
  ),
  protese: <path d={TOOTH} />,
  lente: (
    <>
      <path d="M12 3c4 0 7 3.4 7 7.6 0 4.8-3.4 9.9-7 9.9s-7-5.1-7-9.9C5 6.4 8 3 12 3Z" />
      <path d="M9 8.5c1.2-1 3-1.3 4.6-.6" />
    </>
  ),
  implante: (
    <>
      <path d="M12 3.5c2.4 0 4 1.6 4 3.6 0 1.6-1 2.4-2.2 2.9" />
      <path d="M12 3.5c-2.4 0-4 1.6-4 3.6 0 1.6 1 2.4 2.2 2.9" />
      <path d="M12 10v10.5" />
      <path d="M9.5 12.5h5M9.5 15h5M10.5 17.5h3" />
    </>
  ),
  gengiva: (
    <>
      <path d="M3 8c2.5 0 2.5 3 5 3s2.5-3 5-3 2.5 3 5 3" />
      <path d="M3 8v4.5C3 17 7 20.5 12 20.5S21 17 21 12.5V8" />
    </>
  ),
  enxerto: (
    <>
      <path d="M4 15c2.4 0 2.4-2.6 4.8-2.6S11.2 15 13.6 15 16 12.4 18.4 12.4 20 14 20 14" />
      <path d="M4 19h16" />
      <path d="M12 3v6M9 6h6" />
    </>
  ),
  manutencao: (
    <>
      <path d="M20.5 6.2 17 9.7l-2.7-2.7 3.5-3.5a5 5 0 0 0-6.6 6l-7 7a2 2 0 0 0 2.8 2.8l7-7a5 5 0 0 0 6.5-6.1Z" />
    </>
  ),
  reabilitacao: (
    <>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.9-6.4" />
      <path d="M20.5 4v5h-5" />
      <path d="M9 12.5l2 2 4-4.5" />
    </>
  ),
  clareamento: (
    <>
      <path d="M12 2.8 13.6 8 19 9.5 13.6 11 12 16.2 10.4 11 5 9.5 10.4 8Z" />
      <path d="M18 15.5l.8 2.3 2.2.7-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.7Z" />
    </>
  ),
  coroa: (
    <>
      <path d="M3 9l3.5 3L12 5.5 17.5 12 21 9l-1.7 9.5H4.7Z" />
      <path d="M4.5 19.5h15" />
    </>
  ),
  estetica: (
    <>
      <path d="M11 3.2 12.6 7.6 17 9.2l-4.4 1.6L11 15.2 9.4 10.8 5 9.2l4.4-1.6Z" />
      <path d="M17.5 14.5l.7 2 2 .7-2 .8-.7 2-.8-2-2-.8 2-.7Z" />
    </>
  ),
  extracao: (
    <>
      <path d={TOOTH} />
      <path d="M18.5 15.5v5M16.5 18.5l2 2 2-2" />
    </>
  ),
  prevencao: (
    <>
      <path d="M12 2.8 20 6v6c0 4.4-3.2 7.9-8 9.2-4.8-1.3-8-4.8-8-9.2V6Z" />
      <path d="M8.8 11.8l2.3 2.3 4.3-4.6" />
    </>
  ),
  laser: (
    <>
      <path d="M13.5 2.5 5 13.5h6l-.5 8L19 10.5h-6Z" />
    </>
  ),
  osso: (
    <>
      <path d="M7.6 16.4 16.4 7.6" />
      <path d="M8.6 20a2.6 2.6 0 1 1-3.3-3.3 2.6 2.6 0 1 1 3.3 3.3Z" />
      <path d="M18.7 7.3A2.6 2.6 0 1 0 15.4 4a2.6 2.6 0 1 0 3.3 3.3Z" />
    </>
  ),

  // --- Interface -----------------------------------------------------------
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  seta: <path d="M4 12h15M13 6l6 6-6 6" />,
  check: <path d="M4.5 12.5l5 5 10-11" />,
  whatsapp: (
    <path d="M3.5 20.5l1.3-4.4A8.2 8.2 0 1 1 8 19.3ZM8.9 8.1c-.3 0-.6.1-.8.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.8 4.3 3.8 2.1.8 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3-.3-.2-1.5-.8-1.7-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.2-1.4-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5 0-.2-.6-1.4-.8-1.9-.2-.5-.4-.4-.5-.5Z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5 12 13l8.5-5.5" />
    </>
  ),
  telefone: (
    <path d="M7.2 3.5h-.9c-1.3 0-2.4 1-2.3 2.3.5 6.9 5.3 11.7 12.2 12.2 1.3.1 2.3-1 2.3-2.3v-.9c0-.6-.4-1.2-1-1.4l-2.6-.9c-.6-.2-1.2 0-1.5.5l-.7 1.1c-2-1-3.6-2.6-4.6-4.6l1.1-.7c.5-.3.7-.9.5-1.5l-.9-2.6c-.2-.6-.8-1-1.4-1Z" />
  ),
  local: (
    <>
      <path d="M12 21c4-4.2 6-7.5 6-10.2A6 6 0 0 0 6 10.8C6 13.5 8 16.8 12 21Z" />
      <circle cx="12" cy="10.6" r="2.4" />
    </>
  ),
  relogio: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  agenda: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8.5 3v4M15.5 3v4" />
    </>
  ),
  documento: (
    <>
      <path d="M6 3.5h7.5L19 9v11.5H6Z" />
      <path d="M13.5 3.5V9H19" />
      <path d="M9 13h7M9 16.5h5" />
    </>
  ),
};

interface IconProps {
  name: NomeIcone;
  /** Fornece nome acessível ao ícone. Sem ele, o ícone é decorativo. */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ name, title, className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {CAMINHOS[name]}
    </svg>
  );
}
