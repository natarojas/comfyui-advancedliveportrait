import { useEffect, useRef } from 'react';

/**
 * Revelação suave ao entrar na viewport, via IntersectionObserver.
 *
 * Uma vez revelado, o bloco permanece revelado: o atributo data-revealed não
 * é removido. Isso importa porque garante que nenhum conteúdo fique preso em
 * opacidade zero — na impressão, na exportação em PDF, na captura de página
 * inteira ou em qualquer navegador sem suporte ao observador, o texto aparece.
 *
 * A alternativa em CSS puro (`animation-timeline: view()`) foi descartada
 * justamente por isso: ela mantém invisível tudo o que ainda não entrou na
 * viewport, sem uma rede de segurança.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revelar = () => el.setAttribute('data-revealed', 'true');

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (semMovimento || typeof IntersectionObserver === 'undefined') {
      revelar();
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            revelar();
            observador.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );

    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return ref;
}
