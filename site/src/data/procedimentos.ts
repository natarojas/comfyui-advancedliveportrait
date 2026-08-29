/* ============================================================================
   PROCEDIMENTOS
   ----------------------------------------------------------------------------
   Os nove procedimentos em destaque geram, cada um, uma página própria em
   /procedimentos/:slug — todas renderizadas pelo mesmo template
   (src/pages/Procedimento.tsx). Para adicionar um procedimento novo, basta
   acrescentar um objeto a `procedimentosDestaque`: a rota, o cartão na home,
   o sitemap e o JSON-LD passam a existir sozinhos.

   REDAÇÃO — Resolução CFO-196/2019. Todo texto daqui é publicidade
   odontológica e precisa respeitar:
     · sem promessa ou garantia de resultado;
     · sem superlativos ("o melhor", "o único", "exclusivo");
     · sem preço, desconto, promoção ou parcelamento;
     · sem imagens de "antes e depois";
     · sem sugerir urgência ou criar necessidade estética.
   O tom é informativo: explica o que é, para quem é indicado e como funciona.
   ========================================================================== */

export type IconeNome =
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
  | 'osso';

export interface Etapa {
  titulo: string;
  texto: string;
}

export interface PerguntaResposta {
  pergunta: string;
  resposta: string;
}

export interface Procedimento {
  slug: string;
  nome: string;
  /** Frase curta no cartão da home. */
  resumo: string;
  /** Linha de apoio no topo da página do procedimento. */
  chamada: string;
  icone: IconeNome;
  oQueE: string[];
  indicacoes: string[];
  etapas: Etapa[];
  cuidados: string[];
  faq: PerguntaResposta[];
  /** Slugs de procedimentos relacionados, exibidos no fim da página. */
  relacionados: string[];
}

export const procedimentosDestaque: Procedimento[] = [
  {
    slug: 'protese-protocolo',
    nome: 'Prótese protocolo',
    icone: 'protocolo',
    resumo:
      'Prótese fixa parafusada sobre implantes, indicada para quem perdeu todos os dentes de uma arcada.',
    chamada:
      'Uma arcada completa apoiada em implantes, fixada por parafusos e removível apenas pela dentista.',
    oQueE: [
      'A prótese protocolo é uma prótese total fixa, parafusada sobre implantes instalados no osso da mandíbula ou da maxila. Diferente da dentadura convencional, ela não se apoia na gengiva nem precisa de adesivos: a sustentação vem dos implantes, o que devolve estabilidade durante a fala e a mastigação.',
      'O número de implantes varia conforme o volume e a qualidade do osso de cada pessoa, avaliados por tomografia. A prótese só é removida em consultório, durante as manutenções periódicas.',
    ],
    indicacoes: [
      'Perda total dos dentes em uma ou nas duas arcadas',
      'Dificuldade de adaptação a dentaduras removíveis',
      'Desconforto ou instabilidade da prótese total durante a mastigação',
      'Reabsorção óssea decorrente do uso prolongado de prótese removível',
    ],
    etapas: [
      {
        titulo: 'Avaliação e tomografia',
        texto:
          'Exame clínico, radiografias e tomografia computadorizada para medir o volume ósseo disponível e definir a posição dos implantes.',
      },
      {
        titulo: 'Planejamento digital',
        texto:
          'A quantidade, a inclinação e a distribuição dos implantes são planejadas antes da cirurgia, junto com a projeção estética da arcada.',
      },
      {
        titulo: 'Instalação dos implantes',
        texto:
          'Procedimento cirúrgico realizado com anestesia local. Em casos selecionados, é possível instalar uma prótese provisória no mesmo dia.',
      },
      {
        titulo: 'Osseointegração',
        texto:
          'Período em que o osso se integra aos implantes, geralmente de alguns meses, acompanhado em consultas de controle.',
      },
      {
        titulo: 'Prótese definitiva',
        texto:
          'Moldagem, provas estéticas e funcionais, e instalação da prótese definitiva parafusada.',
      },
    ],
    cuidados: [
      'Higienização diária com escova, escova interdental e irrigador, com atenção à região entre a prótese e a gengiva',
      'Manutenção periódica em consultório para remoção da prótese, limpeza profunda e reaperto dos parafusos',
      'Acompanhamento radiográfico da saúde óssea ao redor dos implantes',
      'Comunicar qualquer mobilidade, folga ou desconforto assim que perceber',
    ],
    faq: [
      {
        pergunta: 'A prótese protocolo pode ser retirada em casa?',
        resposta:
          'Não. Ela é parafusada aos implantes e só é removida em consultório, pela cirurgiã-dentista, durante as manutenções.',
      },
      {
        pergunta: 'Quanto tempo leva o tratamento completo?',
        resposta:
          'O prazo varia conforme a saúde óssea e gengival de cada pessoa e o tipo de carga escolhido. A estimativa é apresentada no plano de tratamento, após a avaliação e a tomografia.',
      },
      {
        pergunta: 'É preciso ter osso suficiente?',
        resposta:
          'Sim, e é justamente isso que a tomografia avalia. Quando o volume ósseo é insuficiente, o enxerto ósseo pode ser indicado como etapa preparatória.',
      },
    ],
    relacionados: ['implante-dentario', 'manutencao-protese-protocolo', 'reabilitacao-oral'],
  },

  {
    slug: 'protese-fixa-sobre-implante',
    nome: 'Prótese fixa sobre implante',
    icone: 'protese',
    resumo:
      'Coroas e pontes fixas sustentadas por implantes, para repor um ou mais dentes ausentes.',
    chamada:
      'Reposição de dentes ausentes com coroas fixas sobre implantes, sem desgastar os dentes vizinhos.',
    oQueE: [
      'Quando um ou mais dentes são perdidos, o implante substitui a raiz e a prótese fixa reproduz a parte visível do dente. A coroa é cimentada ou parafusada sobre o implante, com forma e cor planejadas para acompanhar os dentes ao redor.',
      'Ao contrário da ponte fixa convencional, essa solução não exige desgaste dos dentes vizinhos: cada implante sustenta a própria coroa, preservando a estrutura dental saudável.',
    ],
    indicacoes: [
      'Ausência de um ou de alguns dentes, isolados ou em sequência',
      'Necessidade de repor um dente sem desgastar os adjacentes',
      'Substituição de prótese removível parcial por uma solução fixa',
      'Reposição de dente perdido por fratura, trauma ou extração',
    ],
    etapas: [
      {
        titulo: 'Diagnóstico',
        texto:
          'Avaliação clínica, radiográfica e tomográfica do espaço, do osso disponível e da oclusão.',
      },
      {
        titulo: 'Instalação do implante',
        texto: 'Cirurgia com anestesia local para posicionar o implante no local do dente ausente.',
      },
      {
        titulo: 'Integração e provisório',
        texto:
          'Período de osseointegração, com uso de provisório quando a região é visível ao sorrir.',
      },
      {
        titulo: 'Moldagem e prova',
        texto: 'Registro da forma e da cor, seguido de prova para ajuste estético e funcional.',
      },
      {
        titulo: 'Instalação da coroa',
        texto: 'Fixação da coroa definitiva, com ajuste de mordida e conferência do contato.',
      },
    ],
    cuidados: [
      'Escovação e uso diário de fio dental ou escova interdental ao redor da coroa',
      'Revisões periódicas para conferir a mordida e a saúde da gengiva',
      'Evitar morder objetos rígidos e alimentos muito duros com a coroa',
      'Uso de placa de proteção quando houver bruxismo diagnosticado',
    ],
    faq: [
      {
        pergunta: 'A coroa fica com aparência natural?',
        resposta:
          'A cor, a translucidez e a forma são selecionadas em consulta, tomando os dentes vizinhos como referência. A prova é feita antes da instalação definitiva, justamente para ajustar esses detalhes.',
      },
      {
        pergunta: 'Dói instalar o implante?',
        resposta:
          'O procedimento é feito sob anestesia local. O desconforto no pós-operatório é acompanhado com orientação e prescrição individualizada.',
      },
      {
        pergunta: 'Preciso trocar a coroa com o tempo?',
        resposta:
          'A durabilidade depende da higiene, dos hábitos de mastigação e das manutenções. As revisões periódicas existem para identificar cedo qualquer necessidade de ajuste ou substituição.',
      },
    ],
    relacionados: ['implante-dentario', 'protese-protocolo', 'reabilitacao-oral'],
  },

  {
    slug: 'lentes-de-contato-dentais',
    nome: 'Lentes e facetas de contato dentais',
    icone: 'lente',
    resumo:
      'Lâminas finas de porcelana aplicadas sobre os dentes para ajustar forma, cor e proporção.',
    chamada:
      'Correção de forma, cor e proporção dos dentes com lâminas cerâmicas planejadas caso a caso.',
    oQueE: [
      'As lentes de contato dentais são lâminas de cerâmica muito finas, cimentadas sobre a face visível dos dentes. Elas permitem ajustar cor, formato, tamanho e pequenos desalinhamentos, sempre respeitando as proporções do rosto e do sorriso de cada pessoa.',
      'O planejamento começa por um estudo do sorriso, com fotografias e modelos, antes de qualquer intervenção. O desgaste do dente é mínimo e, em algumas situações clínicas, pode ser dispensado — isso é definido no diagnóstico, não como regra.',
    ],
    indicacoes: [
      'Alterações de cor que não respondem ao clareamento',
      'Dentes com formato ou tamanho desproporcional entre si',
      'Pequenos espaços entre os dentes (diastemas)',
      'Desgastes, fraturas pequenas ou bordas irregulares',
    ],
    etapas: [
      {
        titulo: 'Planejamento do sorriso',
        texto:
          'Fotografias, modelos e análise das proporções faciais para desenhar a proposta antes de executar.',
      },
      {
        titulo: 'Prova do projeto',
        texto:
          'Ensaio do formato planejado diretamente sobre os dentes, para avaliar o resultado esperado em conjunto com a paciente.',
      },
      {
        titulo: 'Preparo e moldagem',
        texto: 'Preparo conservador quando necessário e moldagem para a confecção das lâminas.',
      },
      {
        titulo: 'Prova das lentes',
        texto: 'Verificação de encaixe, cor e contorno antes da cimentação definitiva.',
      },
      {
        titulo: 'Cimentação',
        texto: 'Fixação das lâminas, ajuste da mordida e polimento final.',
      },
    ],
    cuidados: [
      'Higiene diária completa, com fio dental, para preservar a gengiva ao redor das lâminas',
      'Placa de proteção noturna em casos de bruxismo ou apertamento',
      'Evitar morder objetos rígidos, roer unhas ou abrir embalagens com os dentes',
      'Revisões periódicas para conferir margens, contatos e polimento',
    ],
    faq: [
      {
        pergunta: 'É preciso desgastar o dente?',
        resposta:
          'Depende do caso. Em algumas situações o preparo é mínimo ou dispensado; em outras, um desgaste conservador é necessário para acomodar a lâmina sem deixar o dente volumoso. A definição vem do planejamento individual.',
      },
      {
        pergunta: 'Posso ver o resultado antes de decidir?',
        resposta:
          'Sim. O ensaio do projeto é feito sobre os próprios dentes antes da etapa definitiva, e é nesse momento que ajustes de formato e proporção são discutidos.',
      },
      {
        pergunta: 'Lentes mancham com café ou vinho?',
        resposta:
          'A cerâmica é bem menos porosa que a resina, mas as margens e os dentes ao redor seguem sujeitos a pigmentação. Higiene e revisões periódicas fazem diferença nesse ponto.',
      },
    ],
    relacionados: ['clareamento-premium', 'plastica-periodontal', 'reabilitacao-oral'],
  },

  {
    slug: 'implante-dentario',
    nome: 'Implante dentário',
    icone: 'implante',
    resumo:
      'Pino de titânio instalado no osso para substituir a raiz de um dente perdido.',
    chamada:
      'A base de toda reabilitação fixa: um pino de titânio que assume a função da raiz do dente.',
    oQueE: [
      'O implante é um pino de titânio instalado cirurgicamente no osso maxilar ou mandibular, onde passa a exercer a função da raiz do dente perdido. Sobre ele são fixadas coroas, pontes ou próteses totais, conforme o planejamento.',
      'A indicação depende da avaliação do volume ósseo, da saúde da gengiva e de condições sistêmicas. Por isso o exame de imagem e a anamnese detalhada antecedem qualquer decisão cirúrgica.',
    ],
    indicacoes: [
      'Perda de um, vários ou todos os dentes',
      'Substituição de próteses removíveis por soluções fixas',
      'Reposição de dentes após extração ou trauma',
      'Suporte para próteses tipo protocolo e overdentures',
    ],
    etapas: [
      {
        titulo: 'Anamnese e exames',
        texto:
          'Histórico de saúde, exame clínico e tomografia para avaliar osso, gengiva e estruturas vizinhas.',
      },
      {
        titulo: 'Plano de tratamento',
        texto:
          'Definição do número de implantes, do tipo de prótese, das etapas e dos prazos, apresentada antes do início.',
      },
      {
        titulo: 'Cirurgia',
        texto:
          'Instalação do implante sob anestesia local, com protocolo de biossegurança e orientações de pós-operatório.',
      },
      {
        titulo: 'Osseointegração',
        texto: 'Período de integração entre osso e implante, acompanhado em consultas de controle.',
      },
      {
        titulo: 'Reabilitação protética',
        texto: 'Instalação da coroa ou da prótese planejada sobre o implante integrado.',
      },
    ],
    cuidados: [
      'Higiene rigorosa ao redor do implante, incluindo escova interdental',
      'Controle de fatores de risco como tabagismo e diabetes descompensada',
      'Revisões e radiografias periódicas para acompanhar o osso ao redor do implante',
      'Seguir integralmente as orientações de pós-operatório',
    ],
    faq: [
      {
        pergunta: 'Qualquer pessoa pode fazer implante?',
        resposta:
          'A indicação é individual. Condições sistêmicas, uso de determinados medicamentos, saúde gengival e volume ósseo são avaliados antes. Em alguns casos, etapas preparatórias como enxerto ósseo ou tratamento periodontal são necessárias.',
      },
      {
        pergunta: 'O implante pode ser rejeitado?',
        resposta:
          'O titânio é biocompatível e a rejeição no sentido imunológico não ocorre. O que pode acontecer é a falha na osseointegração ou uma inflamação ao redor do implante, geralmente associada a higiene inadequada, tabagismo ou sobrecarga — situações acompanhadas nas revisões.',
      },
      {
        pergunta: 'Preciso ficar sem dente durante o tratamento?',
        resposta:
          'Na maioria dos casos em região visível, um provisório é confeccionado para o período de integração. Isso é definido no plano de tratamento.',
      },
    ],
    relacionados: ['protese-fixa-sobre-implante', 'protese-protocolo', 'reabilitacao-oral'],
  },

  {
    slug: 'plastica-periodontal',
    nome: 'Plástica periodontal',
    icone: 'gengiva',
    resumo:
      'Procedimentos cirúrgicos que ajustam o contorno da gengiva e recobrem raízes expostas.',
    chamada:
      'Cirurgia que trabalha o contorno gengival, corrigindo assimetrias e recobrindo retrações.',
    oQueE: [
      'A plástica periodontal reúne procedimentos cirúrgicos voltados ao tecido gengival: recobrimento de raízes expostas por retração, correção de assimetrias entre os dentes e reposicionamento da margem da gengiva.',
      'O planejamento considera a saúde periodontal, a espessura do tecido e a proporção entre dente e gengiva. Quando há inflamação ativa ou acúmulo de placa, o tratamento periodontal básico antecede a cirurgia.',
    ],
    indicacoes: [
      'Retração gengival com exposição de raiz e sensibilidade',
      'Assimetria entre as margens gengivais dos dentes anteriores',
      'Contorno gengival irregular após tratamento ortodôntico',
      'Preparo do tecido antes de lentes, facetas ou coroas',
    ],
    etapas: [
      {
        titulo: 'Avaliação periodontal',
        texto:
          'Medição de sondagem, avaliação da espessura do tecido e do nível ósseo ao redor dos dentes.',
      },
      {
        titulo: 'Controle da inflamação',
        texto:
          'Raspagem, orientação de higiene e reavaliação, para operar sobre um tecido saudável.',
      },
      {
        titulo: 'Planejamento do contorno',
        texto: 'Definição das margens desejadas, com registro fotográfico e análise de proporção.',
      },
      {
        titulo: 'Cirurgia',
        texto: 'Procedimento com anestesia local, com técnica escolhida conforme o caso.',
      },
      {
        titulo: 'Cicatrização acompanhada',
        texto: 'Retornos programados para acompanhar a maturação do tecido gengival.',
      },
    ],
    cuidados: [
      'Higiene suave na região operada, seguindo a orientação recebida',
      'Uso das medicações e do enxaguante prescritos, quando indicados',
      'Evitar esforço físico intenso nos primeiros dias',
      'Comparecer aos retornos, já que a maturação do tecido leva semanas',
    ],
    faq: [
      {
        pergunta: 'A retração gengival volta depois da cirurgia?',
        resposta:
          'A estabilidade depende do controle das causas: escovação traumática, apertamento, posição do dente e saúde periodontal. Esses fatores são avaliados e acompanhados junto com o procedimento.',
      },
      {
        pergunta: 'A cicatrização é demorada?',
        resposta:
          'O tecido gengival cicatriza em fases. O aspecto inicial melhora em poucas semanas, e a maturação completa do contorno é acompanhada ao longo dos retornos.',
      },
      {
        pergunta: 'Dá para fazer junto com as lentes de contato?',
        resposta:
          'Em muitos planejamentos estéticos a etapa gengival vem antes, para que as lâminas sejam confeccionadas sobre um contorno já definido. A sequência é estabelecida caso a caso.',
      },
    ],
    relacionados: ['enxertos-gengivais', 'lentes-de-contato-dentais', 'reabilitacao-oral'],
  },

  {
    slug: 'enxertos-gengivais',
    nome: 'Enxertos gengivais e sorriso gengival',
    icone: 'enxerto',
    resumo:
      'Aumento de tecido gengival e tratamento da exposição excessiva de gengiva ao sorrir.',
    chamada:
      'Reforço do tecido gengival e manejo da exposição excessiva de gengiva durante o sorriso.',
    oQueE: [
      'O enxerto gengival aumenta a espessura ou a altura do tecido ao redor dos dentes, seja para recobrir raízes expostas, seja para dar mais resistência a uma gengiva fina e frágil. O tecido pode vir do palato da própria paciente ou de substitutos biocompatíveis.',
      'O chamado sorriso gengival — exposição acentuada da gengiva ao sorrir — tem causas variadas: erupção passiva alterada, crescimento vertical da maxila, lábio curto ou hiperatividade do lábio superior. O tratamento só é definido depois de identificar a causa, e nem sempre é cirúrgico.',
    ],
    indicacoes: [
      'Gengiva fina, com risco de retração progressiva',
      'Raízes expostas com sensibilidade ou comprometimento estético',
      'Exposição gengival acentuada ao sorrir',
      'Preparo do tecido antes de reabilitações estéticas ou implantes',
    ],
    etapas: [
      {
        titulo: 'Diagnóstico da causa',
        texto:
          'Análise da relação entre lábio, gengiva, dentes e osso, para identificar a origem do quadro.',
      },
      {
        titulo: 'Preparo periodontal',
        texto: 'Controle de inflamação e ajuste da higiene antes de qualquer etapa cirúrgica.',
      },
      {
        titulo: 'Definição da técnica',
        texto:
          'Escolha entre enxerto de tecido conjuntivo, aumento de coroa clínica ou outra abordagem, conforme a causa identificada.',
      },
      {
        titulo: 'Procedimento',
        texto: 'Cirurgia com anestesia local, com cuidado tanto na área receptora quanto na doadora.',
      },
      {
        titulo: 'Acompanhamento',
        texto: 'Retornos para avaliar cicatrização, integração e estabilidade do contorno.',
      },
    ],
    cuidados: [
      'Alimentação leve e fria nos primeiros dias, conforme orientação',
      'Higiene cuidadosa nas áreas doadora e receptora',
      'Evitar tracionar o lábio para observar a região operada',
      'Manter os retornos programados até a alta do procedimento',
    ],
    faq: [
      {
        pergunta: 'De onde vem o tecido do enxerto?',
        resposta:
          'Com frequência do palato da própria paciente, o que favorece a integração. Também existem substitutos biocompatíveis, indicados conforme a extensão da área e o caso clínico.',
      },
      {
        pergunta: 'Todo sorriso gengival precisa de cirurgia?',
        resposta:
          'Não. O tratamento depende da causa. Situações ligadas à dinâmica do lábio, à posição dos dentes ou ao padrão ósseo pedem abordagens diferentes, e parte delas não é cirúrgica.',
      },
      {
        pergunta: 'O procedimento é doloroso?',
        resposta:
          'É feito sob anestesia local. O desconforto no pós-operatório costuma se concentrar na área doadora e é manejado com a prescrição e as orientações fornecidas.',
      },
    ],
    relacionados: ['plastica-periodontal', 'lentes-de-contato-dentais', 'implante-dentario'],
  },

  {
    slug: 'manutencao-protese-protocolo',
    nome: 'Manutenção de prótese protocolo',
    icone: 'manutencao',
    resumo:
      'Remoção, limpeza profunda e revisão periódica da prótese protocolo em consultório.',
    chamada:
      'A revisão periódica que preserva a saúde dos implantes e a integridade da prótese.',
    oQueE: [
      'A prótese protocolo precisa ser removida periodicamente em consultório para limpeza das partes que a escovação diária não alcança, especialmente a face interna e a região de contato com a gengiva.',
      'A manutenção também é o momento de conferir o aperto dos parafusos, avaliar a saúde do tecido ao redor dos implantes e acompanhar o nível ósseo por radiografia. É esse acompanhamento que permite identificar cedo alterações como a peri-implantite.',
    ],
    indicacoes: [
      'Uso de prótese protocolo, independentemente de haver sintomas',
      'Acúmulo de resíduo ou mau odor na região da prótese',
      'Sensação de folga, mobilidade ou desconforto ao mastigar',
      'Sangramento ou inchaço da gengiva ao redor dos implantes',
    ],
    etapas: [
      {
        titulo: 'Remoção da prótese',
        texto: 'Desparafusamento em consultório, com acesso completo à região dos implantes.',
      },
      {
        titulo: 'Limpeza profunda',
        texto:
          'Higienização da prótese e da região peri-implantar, removendo biofilme e cálculo acumulados.',
      },
      {
        titulo: 'Avaliação dos implantes',
        texto:
          'Verificação de sangramento, profundidade de sondagem e estabilidade de cada implante.',
      },
      {
        titulo: 'Controle radiográfico',
        texto: 'Radiografias para comparar o nível ósseo com os registros anteriores.',
      },
      {
        titulo: 'Recolocação e ajuste',
        texto: 'Reinstalação da prótese com torque adequado e conferência da mordida.',
      },
    ],
    cuidados: [
      'Manter a rotina diária de escova, escova interdental e irrigador',
      'Respeitar o intervalo de manutenção indicado, mesmo sem sintomas',
      'Relatar qualquer mudança na mordida, folga ou odor persistente',
      'Guardar o histórico de manutenções para acompanhar a evolução',
    ],
    faq: [
      {
        pergunta: 'De quanto em quanto tempo devo fazer a manutenção?',
        resposta:
          'O intervalo é individual e leva em conta a higiene, o tipo de prótese e a resposta do tecido. Ele é definido e revisado a cada retorno.',
      },
      {
        pergunta: 'Posso manter a prótese só com escovação em casa?',
        resposta:
          'A escovação diária é indispensável, mas não alcança todas as superfícies. A remoção periódica em consultório complementa a higiene doméstica.',
      },
      {
        pergunta: 'A manutenção serve para prótese feita em outro consultório?',
        resposta:
          'Sim. A avaliação inicial identifica o sistema de implantes e os componentes utilizados antes de qualquer intervenção.',
      },
    ],
    relacionados: ['protese-protocolo', 'implante-dentario', 'reabilitacao-oral'],
  },

  {
    slug: 'reabilitacao-oral',
    nome: 'Reabilitação oral',
    icone: 'reabilitacao',
    resumo:
      'Planejamento integrado que devolve função mastigatória, saúde e harmonia ao sorriso.',
    chamada:
      'A visão do conjunto: função, saúde e estética planejadas em um único tratamento.',
    oQueE: [
      'A reabilitação oral não é um procedimento isolado, e sim um planejamento que organiza vários tratamentos em uma sequência lógica. Ela parte do diagnóstico completo — dentes, gengiva, osso, articulação e mordida — para devolver função mastigatória e saúde bucal.',
      'Um plano pode combinar tratamento periodontal, implantes, próteses, procedimentos estéticos e ajuste oclusal. A ordem das etapas importa tanto quanto a execução de cada uma, e é isso que o planejamento define antes de começar.',
    ],
    indicacoes: [
      'Perdas dentárias múltiplas ou desgaste generalizado',
      'Dificuldade de mastigação ou alteração na mordida',
      'Tratamentos anteriores que precisam ser refeitos ou integrados',
      'Necessidade de combinar saúde periodontal, função e estética',
    ],
    etapas: [
      {
        titulo: 'Diagnóstico completo',
        texto:
          'Exame clínico, fotografias, radiografias, tomografia e modelos, além do histórico de saúde geral.',
      },
      {
        titulo: 'Plano de tratamento',
        texto:
          'Definição das etapas, da sequência e dos prazos, apresentada e discutida antes do início.',
      },
      {
        titulo: 'Fase de estabilização',
        texto:
          'Tratamento de cáries, doença periodontal e outras condições ativas, para partir de uma base saudável.',
      },
      {
        titulo: 'Fase reabilitadora',
        texto:
          'Execução de implantes, próteses e procedimentos estéticos, na ordem estabelecida.',
      },
      {
        titulo: 'Manutenção',
        texto:
          'Retornos periódicos para preservar o que foi reabilitado e acompanhar a saúde bucal.',
      },
    ],
    cuidados: [
      'Comparecer às consultas de cada etapa, respeitando a sequência planejada',
      'Manter a rotina de higiene orientada para o tipo de reabilitação recebida',
      'Informar mudanças na saúde geral ou no uso de medicamentos',
      'Seguir o programa de manutenção após a conclusão do tratamento',
    ],
    faq: [
      {
        pergunta: 'Reabilitação oral é só para quem perdeu muitos dentes?',
        resposta:
          'Não. O termo se refere ao planejamento integrado. Ele também se aplica a quem tem os dentes, mas apresenta desgaste, alteração de mordida ou tratamentos antigos que precisam ser reorganizados.',
      },
      {
        pergunta: 'Quanto tempo dura o tratamento?',
        resposta:
          'Depende do número de etapas e da resposta biológica de cada fase. A estimativa de prazo faz parte do plano apresentado após o diagnóstico.',
      },
      {
        pergunta: 'Posso fazer as etapas aos poucos?',
        resposta:
          'O plano pode ser executado em fases, desde que a sequência clínica seja respeitada. Algumas etapas dependem da conclusão de outras para funcionar como o previsto.',
      },
    ],
    relacionados: ['implante-dentario', 'protese-protocolo', 'lentes-de-contato-dentais'],
  },

  {
    slug: 'clareamento-premium',
    nome: 'Clareamento Premium',
    icone: 'clareamento',
    resumo:
      'Protocolo de clareamento supervisionado, com avaliação prévia e controle de sensibilidade.',
    chamada:
      'Clareamento com avaliação prévia, protocolo individualizado e acompanhamento da sensibilidade.',
    oQueE: [
      'O clareamento age sobre os pigmentos presentes na estrutura do dente por meio de géis à base de peróxido. O protocolo pode ser feito em consultório, em casa com moldeiras individuais, ou combinando as duas abordagens.',
      'A avaliação prévia é o que torna o procedimento seguro: cáries, restaurações infiltradas, retrações e sensibilidade precisam ser identificadas e tratadas antes. Restaurações, coroas e lentes não clareiam, e isso é considerado no planejamento.',
    ],
    indicacoes: [
      'Escurecimento gradual dos dentes ao longo do tempo',
      'Pigmentação associada a café, chá, vinho ou tabaco',
      'Etapa preparatória antes de restaurações estéticas',
      'Vontade de uniformizar a cor antes de um tratamento restaurador',
    ],
    etapas: [
      {
        titulo: 'Avaliação prévia',
        texto:
          'Exame de cáries, restaurações, sensibilidade e saúde gengival, com registro da cor inicial.',
      },
      {
        titulo: 'Profilaxia',
        texto: 'Limpeza profissional para remover pigmentação extrínseca antes de iniciar.',
      },
      {
        titulo: 'Protocolo individualizado',
        texto:
          'Definição da concentração, do tempo de uso e da combinação entre consultório e uso caseiro.',
      },
      {
        titulo: 'Sessões acompanhadas',
        texto: 'Aplicação supervisionada, com manejo de sensibilidade quando necessário.',
      },
      {
        titulo: 'Avaliação final',
        texto: 'Registro da cor obtida e orientação de manutenção.',
      },
    ],
    cuidados: [
      'Reduzir alimentos e bebidas pigmentantes nos dias seguintes a cada sessão',
      'Usar dentifrício para sensibilidade quando orientado',
      'Não aumentar tempo ou frequência por conta própria',
      'Aguardar o período indicado antes de trocar restaurações, já que a cor ainda se estabiliza',
    ],
    faq: [
      {
        pergunta: 'O clareamento causa sensibilidade?',
        resposta:
          'A sensibilidade é uma reação possível e geralmente transitória. Ela é prevista no protocolo e manejada com ajuste de concentração, intervalo entre sessões e produtos dessensibilizantes.',
      },
      {
        pergunta: 'Restaurações e lentes também clareiam?',
        resposta:
          'Não. Materiais restauradores mantêm a cor original. Quando existem restaurações visíveis, a substituição costuma ser planejada após a estabilização da cor.',
      },
      {
        pergunta: 'Quanto tempo dura o efeito?',
        resposta:
          'Varia conforme hábitos alimentares, tabagismo e higiene. Sessões de manutenção podem ser indicadas periodicamente, sempre com avaliação.',
      },
    ],
    relacionados: ['lentes-de-contato-dentais', 'reabilitacao-oral', 'plastica-periodontal'],
  },
];

/** Procedimentos também realizados, listados na home sem página própria. */
export interface ProcedimentoSecundario {
  nome: string;
  descricao: string;
  icone: IconeNome;
}

export const procedimentosSecundarios: ProcedimentoSecundario[] = [
  {
    nome: 'Próteses e coroas',
    descricao: 'Coroas unitárias, pontes e próteses removíveis planejadas caso a caso.',
    icone: 'coroa',
  },
  {
    nome: 'Odontologia estética',
    descricao: 'Restaurações em resina, ajustes de forma e harmonização do sorriso.',
    icone: 'estetica',
  },
  {
    nome: 'Extrações',
    descricao: 'Remoção de dentes comprometidos, incluindo casos com indicação cirúrgica.',
    icone: 'extracao',
  },
  {
    nome: 'Consulta de prevenção',
    descricao: 'Avaliação periódica, profilaxia e orientação de higiene individualizada.',
    icone: 'prevencao',
  },
  {
    nome: 'Laserterapia',
    descricao: 'Recurso auxiliar na cicatrização, no controle da dor e no pós-operatório.',
    icone: 'laser',
  },
  {
    nome: 'Enxertos ósseos',
    descricao: 'Reconstrução do volume ósseo para viabilizar a instalação de implantes.',
    icone: 'osso',
  },
];

export function buscarProcedimento(slug: string | undefined): Procedimento | undefined {
  return procedimentosDestaque.find((p) => p.slug === slug);
}
