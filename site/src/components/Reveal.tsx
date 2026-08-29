import type { ElementType, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  /** Elemento renderizado. Padrão: <div>. */
  as?: ElementType;
  className?: string;
  id?: string;
  'aria-labelledby'?: string;
}

/** Envolve um bloco para que ele apareça suavemente ao entrar na viewport. */
export function Reveal({ children, as: Tag = 'div', className, ...rest }: RevealProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <Tag ref={ref} className={className ? `reveal ${className}` : 'reveal'} {...rest}>
      {children}
    </Tag>
  );
}
