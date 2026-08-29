import { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clinica, linkWhatsApp } from '../data/clinica';
import { Icon } from './Icon';

const LINKS = [
  { rotulo: 'Procedimentos', para: '/#procedimentos' },
  { rotulo: 'Reabilitação', para: '/#jornada' },
  { rotulo: 'Sobre', para: '/#sobre' },
  { rotulo: 'Localização', para: '/#localizacao' },
];

export function Header() {
  const [aberto, setAberto] = useState(false);
  const menuId = useId();
  const { pathname, hash } = useLocation();

  // Fecha o menu ao navegar para outra página ou âncora.
  useEffect(() => setAberto(false), [pathname, hash]);

  // Esc fecha o menu (WCAG 2.1.2 — nada retém o foco).
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false);
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label={`${clinica.nomeCompleto} — página inicial`}>
          <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <rect width="64" height="64" rx="16" fill="var(--sand-400)" />
            <path
              d="M20 46V30a12 12 0 0 1 24 0v16"
              fill="none"
              stroke="var(--ink-900)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M32 46V33"
              fill="none"
              stroke="var(--ink-900)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="logo__text">
            <span className="logo__name">{clinica.nome}</span>
            <span className="logo__tag">{clinica.especialidade}</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={aberto}
          aria-controls={menuId}
          onClick={() => setAberto((v) => !v)}
        >
          <Icon name={aberto ? 'fechar' : 'menu'} title={aberto ? 'Fechar menu' : 'Abrir menu'} />
        </button>

        <nav
          id={menuId}
          className="nav header__nav"
          data-open={aberto}
          aria-label="Navegação principal"
        >
          {LINKS.map((link) => (
            <Link key={link.para} to={link.para} className="nav__link">
              {link.rotulo}
            </Link>
          ))}
          <a className="btn btn--primary btn--sm" href={linkWhatsApp()}>
            <Icon name="agenda" className="btn__icon" />
            Agendar avaliação
          </a>
        </nav>
      </div>
    </header>
  );
}
