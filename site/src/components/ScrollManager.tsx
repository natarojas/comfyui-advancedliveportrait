import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restaura a posição de rolagem a cada navegação: volta ao topo em uma página
 * nova e vai até a âncora quando a URL traz um hash — inclusive quando o link
 * parte de outra página, como "/#contato" no rodapé.
 *
 * O foco vai junto com a rolagem, para que quem navega por teclado ou leitor
 * de tela continue de onde a página realmente está (WCAG 2.4.3).
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const alvo = document.getElementById(hash.slice(1));
    if (!alvo) return;

    alvo.scrollIntoView({ block: 'start' });
    // tabIndex -1 torna a seção focável por script sem entrar na ordem de tabulação.
    alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
