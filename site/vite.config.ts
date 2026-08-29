import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { clinica } from './src/data/clinica';
import { procedimentosDestaque } from './src/data/procedimentos';

/**
 * Gera o sitemap.xml a partir dos mesmos dados que alimentam o site, para que
 * ele nunca fique defasado: acrescentar um procedimento em
 * src/data/procedimentos.ts já o inclui aqui.
 */
function sitemap(): Plugin {
  return {
    name: 'sitemap-do-consultorio',
    apply: 'build',
    generateBundle() {
      const hoje = new Date().toISOString().slice(0, 10);
      const rotas = [
        { caminho: '/', prioridade: '1.0' },
        ...procedimentosDestaque.map((p) => ({
          caminho: `/procedimentos/${p.slug}`,
          prioridade: '0.8',
        })),
        { caminho: '/politica-de-privacidade', prioridade: '0.3' },
      ];

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...rotas.map(
          (r) =>
            `  <url><loc>${clinica.site}${r.caminho}</loc>` +
            `<lastmod>${hoje}</lastmod><priority>${r.prioridade}</priority></url>`,
        ),
        '</urlset>',
        '',
      ].join('\n');

      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
    },
  };
}

// Dois modos de build:
//   `npm run build`          → build normal, com assets separados (produção)
//   `npm run build:preview`  → tudo inline em um único HTML, para publicar o
//                              rascunho e a Dra. Laerti revisar pelo celular.
export default defineConfig(({ mode }) => {
  const singlefile = mode === 'singlefile';

  return {
    plugins: [react(), sitemap(), ...(singlefile ? [viteSingleFile()] : [])],
    // No modo arquivo único o HTML é aberto de uma URL qualquer, então o
    // roteador roda em memória (ver src/main.tsx) e os caminhos são relativos.
    base: singlefile ? './' : '/',
    define: {
      __SINGLEFILE__: JSON.stringify(singlefile),
    },
    build: {
      target: 'es2022',
      cssTarget: 'chrome111',
      outDir: singlefile ? 'dist-preview' : 'dist',
      assetsInlineLimit: singlefile ? 100_000_000 : 4096,
    },
  };
});
