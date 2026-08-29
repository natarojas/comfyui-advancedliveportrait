# Site — Dra. Laerti A. Souza | Reabilitação Oral e Estética

Rascunho do site institucional do consultório, em React 19 + TypeScript + Vite.
Vive em `site/`, isolado do custom node Python do ComfyUI que ocupa a raiz deste
repositório — nada fora desta pasta é tocado.

## Rodando

```bash
cd site
npm install
npm run dev        # servidor de desenvolvimento
npm run build      # build de produção em dist/
npm run preview    # serve o build
```

## Antes de publicar

Dois itens são bloqueantes:

1. **Número do CRO-MS.** A Resolução CFO-196/2019 exige o nome e a inscrição do
   responsável técnico em toda peça publicitária, o site incluído. Sem ele o site
   fica irregular. Preencha em `src/data/clinica.ts`.
2. **Revisão jurídica da política de privacidade.** O texto em
   `src/pages/PoliticaPrivacidade.tsx` é um modelo inicial, não uma peça revisada.

Enquanto houver campos pendentes, o rodapé exibe um aviso listando o que falta.
O aviso some sozinho quando `pendencias()` fica vazia.

## Onde mexer

| Para mudar | Edite |
|---|---|
| Cores, fontes, espaçamentos | `src/styles/theme.css` |
| Endereço, contatos, CRO, horários, bio | `src/data/clinica.ts` |
| Procedimentos (texto, etapas, FAQ) | `src/data/procedimentos.ts` |
| Dúvidas frequentes da home | `src/data/faq.ts` |

Acrescentar um objeto a `procedimentosDestaque` cria de uma vez: a página em
`/procedimentos/:slug`, o cartão na home, a entrada no rodapé, o JSON-LD e a
linha no `sitemap.xml`.

## Identidade visual

Extraída dos moodboards da cliente ("CLEAN GIRL" e "BrandColors"), unificando os
dois sistemas: bege `#ccbba1` como cor de ação e sage `#b1b1ab` como secundária.

Duas restrições que a paleta impõe e que o CSS já respeita:

- Bege e sage são claros demais para receber texto branco (`#ccbba1` + branco =
  1,89:1). Sobre eles o texto é sempre `--ink-900`, que dá 6,21:1 — WCAG AA.
- A **Sloop Script Pro** dos moodboards é comercial (Sudtipos) e não pode ser
  usada sem licença web. No lugar dela entra a *Pinyon Script*, gratuita. Noto
  Serif Display e Raleway são livres e foram mantidas.

## Imagens

Não há fotografia profissional ainda. Os espaços reservados são composições em
CSS, com um comentário no código indicando qual foto entra em cada um. Trocar
por fotos reais não exige mexer no layout.

Sobre fotos de "antes e depois": a Res. CFO-196/2019 as veda em publicidade
odontológica, e por isso o layout não reserva espaço para elas.

## Verificação já realizada

- `npm run build` sem erros de TypeScript
- axe-core (WCAG 2.0/2.1/2.2 AA + best-practice): **0 violações** em 4 rotas
  × 2 larguras (1440px e 390px)
- Navegação por teclado: link de pulo, foco visível, menu mobile abre e fecha
  com Esc
- Sem rolagem horizontal em 360px, 768px e 1440px
