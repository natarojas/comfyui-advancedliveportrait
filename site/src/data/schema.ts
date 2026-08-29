/* ============================================================================
   Dados estruturados schema.org
   ----------------------------------------------------------------------------
   Alimentam a busca local do Google (ficha do consultório, horários, endereço)
   e os resultados enriquecidos das páginas de procedimento. Tudo é montado a
   partir de src/data/clinica.ts — campos ainda pendentes são simplesmente
   omitidos, em vez de irem para o ar com valor de exemplo.
   ========================================================================== */

import { clinica, pendente, linkInstagram } from './clinica';
import type { PerguntaResposta, Procedimento } from './procedimentos';

export function schemaConsultorio(): object {
  const { endereco, contato, horarios } = clinica;

  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${clinica.site}/#consultorio`,
    name: clinica.nomeCompleto,
    url: clinica.site,
    description:
      'Consultório odontológico em Campo Grande/MS especializado em reabilitação oral e ' +
      'estética: implantes, próteses sobre implante, lentes de contato dentais e ' +
      'procedimentos periodontais estéticos.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: endereco.logradouro,
      addressLocality: endereco.cidade,
      addressRegion: endereco.uf,
      addressCountry: endereco.pais,
      ...(pendente(endereco.cep) ? {} : { postalCode: endereco.cep }),
    },
    areaServed: {
      '@type': 'City',
      name: `${endereco.cidade} - ${endereco.uf}`,
    },
    medicalSpecialty: 'Dentistry',
    availableService: [
      'Implante dentário',
      'Prótese sobre implante',
      'Prótese protocolo',
      'Reabilitação oral',
      'Lentes de contato dentais',
      'Plástica periodontal',
      'Enxerto gengival',
      'Clareamento dental',
    ].map((nome) => ({ '@type': 'MedicalProcedure', name: nome })),
    openingHoursSpecification: horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      description: `${h.dias}: ${h.horario}`,
    })),
    openingHours: horarios.map((h) => h.schema),
    ...(pendente(contato.telefoneExibicao) ? {} : { telephone: contato.telefoneExibicao }),
    ...(pendente(contato.email) ? {} : { email: contato.email }),
    ...(linkInstagram() ? { sameAs: [linkInstagram()] } : {}),
    ...(pendente(clinica.cro)
      ? {}
      : {
          employee: {
            '@type': 'Person',
            name: clinica.nome,
            jobTitle: 'Cirurgiã-dentista',
            identifier: clinica.cro,
          },
        }),
  };
}

export function schemaProcedimento(p: Procedimento): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: p.nome,
    description: p.oQueE[0],
    url: `${clinica.site}/procedimentos/${p.slug}`,
    procedureType: 'https://schema.org/TherapeuticProcedure',
    bodyLocation: 'Cavidade oral',
    howPerformed: p.etapas.map((e) => `${e.titulo}: ${e.texto}`).join(' '),
    followup: p.cuidados.join(' '),
    provider: { '@id': `${clinica.site}/#consultorio` },
  };
}

export function schemaTrilha(itens: { nome: string; caminho: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: `${clinica.site}${item.caminho}`,
    })),
  };
}

export function schemaFaq(perguntas: PerguntaResposta[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: perguntas.map((q) => ({
      '@type': 'Question',
      name: q.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: q.resposta },
    })),
  };
}
