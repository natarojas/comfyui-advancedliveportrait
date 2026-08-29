import type { PerguntaResposta } from './procedimentos';

/** Dúvidas gerais exibidas na home. As específicas ficam em cada procedimento. */
export const faqGeral: PerguntaResposta[] = [
  {
    pergunta: 'Como funciona a primeira consulta?',
    resposta:
      'A primeira consulta é de avaliação. Ela reúne o histórico de saúde, o exame clínico e, quando necessário, exames de imagem. A partir daí é montado o plano de tratamento, com etapas e prazos, apresentado antes de qualquer procedimento.',
  },
  {
    pergunta: 'Preciso levar exames anteriores?',
    resposta:
      'Sim, sempre que tiver. Radiografias, tomografias e relatórios recentes ajudam no diagnóstico e podem evitar a repetição de exames.',
  },
  {
    pergunta: 'Vocês atendem convênio?',
    resposta:
      'Entre em contato pelo WhatsApp para confirmar as formas de atendimento disponíveis no momento.',
  },
  {
    pergunta: 'Faço tratamento com outro dentista. Posso fazer uma segunda avaliação?',
    resposta:
      'Sim. A avaliação parte do exame clínico atual e do que já foi executado, e resulta em uma análise das opções disponíveis daqui em diante.',
  },
  {
    pergunta: 'Tenho medo de dentista. Como é o atendimento?',
    resposta:
      'O atendimento é conduzido em ritmo combinado, com explicação de cada etapa antes de executá-la. Relate essa questão logo na primeira consulta para que o plano seja adaptado.',
  },
  {
    pergunta: 'Quanto tempo dura um tratamento de reabilitação?',
    resposta:
      'Depende do número de etapas envolvidas e da resposta biológica de cada fase, especialmente quando há implantes ou enxertos. A estimativa de prazo faz parte do plano apresentado após o diagnóstico.',
  },
];
