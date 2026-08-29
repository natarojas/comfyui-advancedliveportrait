import { clinica } from '../data/clinica';

interface SeoProps {
  /** Título da aba. O nome da clínica é acrescentado automaticamente. */
  titulo: string;
  descricao: string;
  /** Caminho da página, começando com "/". */
  caminho: string;
  /** Um ou mais blocos de dados estruturados schema.org. */
  jsonLd?: object | object[];
}

/**
 * Metadados da página.
 *
 * O React 19 içoa `<title>`, `<meta>` e `<link>` para o <head> mesmo quando
 * declarados no meio da árvore — não é preciso react-helmet nem nada parecido.
 * O JSON-LD fica onde for renderizado, o que é suficiente: os buscadores leem
 * dados estruturados em qualquer ponto do documento.
 */
export function Seo({ titulo, descricao, caminho, jsonLd }: SeoProps) {
  const tituloCompleto =
    caminho === '/' ? titulo : `${titulo} | ${clinica.nome}`;
  const url = `${clinica.site}${caminho}`;
  const blocos = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <>
      <title>{tituloCompleto}</title>
      <meta name="description" content={descricao} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={clinica.nomeCompleto} />
      <meta property="og:title" content={tituloCompleto} />
      <meta property="og:description" content={descricao} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={tituloCompleto} />
      <meta name="twitter:description" content={descricao} />

      {blocos.map((bloco, i) => (
        <script
          key={i}
          type="application/ld+json"
          // O conteúdo vem de dados nossos, definidos em src/data — nunca de
          // entrada do usuário.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bloco) }}
        />
      ))}
    </>
  );
}
