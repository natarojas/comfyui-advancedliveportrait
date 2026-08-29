/* ============================================================================
   DADOS DA CLÍNICA — único ponto de edição
   ----------------------------------------------------------------------------
   Todo o site lê deste arquivo: cabeçalho, rodapé, formulário, JSON-LD e as
   páginas de procedimento. Para atualizar o site, edite aqui e mais nada.

   Os campos marcados com PENDENTE ainda não foram informados. Enquanto houver
   pendências, o rodapé exibe um aviso listando o que falta (só no rascunho —
   o aviso some sozinho quando tudo estiver preenchido).
   ========================================================================== */

/** Marcador de campo ainda não informado. Substitua pelo valor real. */
export const PENDENTE = '__PENDENTE__';

export const clinica = {
  nome: 'Dra. Laerti A. Souza',
  especialidade: 'Reabilitação Oral e Estética',
  nomeCompleto: 'Dra. Laerti A. Souza — Reabilitação Oral e Estética',

  cnpj: '62.651.611/0001-57',

  // TODO: obrigatório por lei antes de publicar. A Resolução CFO-196/2019 exige
  // o nome e o número de inscrição do responsável técnico em toda peça
  // publicitária, o site incluído. Formato: 'CRO-MS 12345'.
  cro: PENDENTE,

  endereco: {
    logradouro: 'Rua João Scarano, 345',
    bairro: 'Colibri',
    cidade: 'Campo Grande',
    uf: 'MS',
    cep: PENDENTE, // TODO: informar o CEP
    pais: 'BR',
  },

  contato: {
    // TODO: apenas dígitos, com código do país e DDD. Ex.: '5567999998888'
    whatsapp: PENDENTE,
    // TODO: formato de exibição. Ex.: '(67) 99999-8888'
    telefoneExibicao: PENDENTE,
    email: PENDENTE, // TODO
    instagram: PENDENTE, // TODO: apenas o usuário, sem @. Ex.: 'dralaertisouza'
  },

  /** Horários de atendimento. Usado no rodapé, na seção de localização e no JSON-LD. */
  horarios: [
    // TODO: confirmar os horários reais.
    { dias: 'Segunda a sexta', horario: '08h às 18h', schema: 'Mo-Fr 08:00-18:00' },
    { dias: 'Sábado', horario: 'Mediante agendamento', schema: 'Sa 08:00-12:00' },
  ],

  /** Biografia exibida na seção "Sobre". */
  sobre: {
    // TODO: substituir pelo texto real de formação e trajetória.
    resumo:
      'Cirurgiã-dentista dedicada à reabilitação oral e à odontologia estética, com atuação ' +
      'em implantodontia, próteses sobre implante e procedimentos periodontais estéticos. ' +
      'O atendimento parte sempre de um diagnóstico detalhado e de um plano de tratamento ' +
      'construído junto com cada paciente.',
    formacao: [
      'Graduação em Odontologia', // TODO: instituição e ano
      'Especialização em Implantodontia', // TODO: instituição e ano
      'Formação em Reabilitação Oral e Odontologia Estética', // TODO
    ],
  },

  /** Domínio final do site. Usado em canonical, Open Graph e sitemap. */
  site: 'https://dralaertisouza.com.br', // TODO: confirmar o domínio contratado
};

/** Um campo está pendente quando ainda carrega o marcador. */
export function pendente(valor: string): boolean {
  return valor === PENDENTE;
}

/** Endereço em uma linha, para exibição e para o JSON-LD. */
export function enderecoCompleto(): string {
  const { logradouro, bairro, cidade, uf, cep } = clinica.endereco;
  const partes = [logradouro, `Bairro ${bairro}`, `${cidade} - ${uf}`];
  if (!pendente(cep)) partes.push(`CEP ${cep}`);
  return partes.join(', ');
}

/**
 * Link do WhatsApp com mensagem pré-preenchida.
 * Enquanto o número não for informado, devolve a âncora da seção de contato,
 * para que o botão continue levando a algum lugar útil.
 */
export function linkWhatsApp(mensagem?: string): string {
  const { whatsapp } = clinica.contato;
  if (pendente(whatsapp)) return '#contato';
  const texto = mensagem ?? 'Olá! Gostaria de agendar uma avaliação.';
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function linkInstagram(): string | null {
  const { instagram } = clinica.contato;
  return pendente(instagram) ? null : `https://instagram.com/${instagram}`;
}

export function linkEmail(): string | null {
  const { email } = clinica.contato;
  return pendente(email) ? null : `mailto:${email}`;
}

/** Busca do endereço no Google Maps. */
export function linkMapa(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto())}`;
}

/**
 * Lista, em linguagem natural, o que ainda falta preencher.
 * O rodapé usa isto para exibir o aviso de rascunho — quando a lista fica
 * vazia, o aviso desaparece sozinho.
 */
export function pendencias(): string[] {
  const faltando: string[] = [];

  if (pendente(clinica.cro)) faltando.push('Número do CRO-MS (exigido pela Res. CFO-196/2019)');
  if (pendente(clinica.contato.whatsapp)) faltando.push('Número de WhatsApp');
  if (pendente(clinica.contato.telefoneExibicao)) faltando.push('Telefone para exibição');
  if (pendente(clinica.contato.email)) faltando.push('E-mail de contato');
  if (pendente(clinica.contato.instagram)) faltando.push('Perfil do Instagram');
  if (pendente(clinica.endereco.cep)) faltando.push('CEP do consultório');

  return faltando;
}
