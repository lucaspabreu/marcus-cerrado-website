// Conteúdo das páginas /mentoria/[id] (Mentoria Cerrado, uma por carreira).
// Fonte: apresentação da live de lançamento (lancamento-cerrado-live, nov/2026).

import { ofertaConcursos } from "./produtos";

export type CarreiraMentoria = "prf" | "pm-go";

export interface CarreiraInfo {
  id: CarreiraMentoria;
  sigla: string;
  nome: string;
  /** Brasão pequeno (128px) pros selos; os originais pesam 180–380 KB. */
  brasao: string;
  /** Banner do card (o mesmo dos Materiais, de data/produtos.ts). */
  imagem?: string;
}

const brasoes: Record<CarreiraMentoria, string> = {
  prf: "/mentoria/brasao-prf-128.webp",
  "pm-go": "/mentoria/brasao-pmgo-128.webp",
};

// Carreiras com mentoria. O id é o mesmo da página de concurso (/concursos/[id])
// e vira a rota /mentoria/[id]. Sigla, nome e banner vêm de data/produtos.ts.
export const carreirasMentoria: CarreiraInfo[] = (["prf", "pm-go"] as const).map((id) => {
  const concurso = ofertaConcursos.find((c) => c.id === id)!;
  return {
    id,
    sigla: concurso.sigla,
    nome: concurso.nome,
    brasao: brasoes[id],
    imagem: concurso.imagem,
  };
});

export interface PlanoMentoria {
  id: "3m" | "6m";
  meses: number;
  preco: number;
  /** Valor da parcela, só o número. Copiar do Hotmart — não é conta redonda. */
  parcela: string;
  parcelas: number;
  encontros: string;
  /** Checkout por carreira. */
  checkout: Record<CarreiraMentoria, string>;
}

// Um produto só na Hotmart (Q108636142E), uma oferta por carreira × duração.
// Links tirados dos QR codes do slide "Garanta sua vaga". Se trocar a oferta
// no painel, troque aqui. `sck` marca a venda como vinda do site.
export const planosMentoria: PlanoMentoria[] = [
  {
    id: "3m",
    meses: 3,
    preco: 997,
    parcela: "101,91",
    parcelas: 12,
    encontros: "Cerca de 6 encontros ao vivo",
    checkout: {
      prf: "https://pay.hotmart.com/Q108636142E?off=o2vv1o70&sck=sitecerrado",
      "pm-go": "https://pay.hotmart.com/Q108636142E?off=mdh14ryb&sck=sitecerrado",
    },
  },
  {
    id: "6m",
    meses: 6,
    preco: 1497,
    parcela: "153,02",
    parcelas: 12,
    encontros: "Cerca de 12 encontros ao vivo",
    checkout: {
      prf: "https://pay.hotmart.com/Q108636142E?off=15emcp64&sck=sitecerrado",
      "pm-go": "https://pay.hotmart.com/Q108636142E?off=hv93e4qg&sck=sitecerrado",
    },
  },
];

// Bônus do lançamento: +1 mês no plano de 6 meses até sexta.
// Some sozinho da página quando passa de `encerraEm` (checado no navegador).
// Pra desligar antes, ponha `ativo: false`.
export const bonusMentoria = {
  ativo: true,
  plano: "6m" as PlanoMentoria["id"],
  texto: "+1 mês de bônus",
  prazo: "sexta, 04/12",
  encerraEm: "2026-12-04T23:59:00-03:00",
};

// PRF: efetivo previsto no Estudo de Impacto Orçamentário.
export const efetivoPRF = [
  { rotulo: "Hoje", valor: 13000 },
  { rotulo: "2028", valor: 17571 },
  { rotulo: "2029", valor: 22143 },
  { rotulo: "2030", valor: 26000 },
];

// Notícias de novembro/2026. Envelhecem rápido: revisar ou tirar quando
// deixarem de ser "as últimas semanas".
export const noticiasConcursos = [
  { data: "09/11", orgao: "PRF", texto: "Estudo projeta dobrar o efetivo, de 13 mil para 26 mil", valor: "26 mil" },
  { data: "12/11", orgao: "PRF", texto: "Ministra Esther Dweck confirma novo concurso para 2027", valor: "2027" },
  { data: "23/11", orgao: "PRF", texto: "Caderno técnico aponta três cenários de efetivo", valor: "+8.900" },
  { data: "24/11", orgao: "PM-GO", texto: "Governador Daniel Vilela aponta novos editais em Goiás", valor: "2027" },
  { data: "27/11", orgao: "PRF", texto: "PRF pede R$ 2,2 bilhões ao Ministério da Justiça", valor: "R$ 2,2 bi" },
];

export interface ItemProfessor {
  id: string;
  destaque: string;
  titulo: string;
  texto: string;
}

export const professorJunto: ItemProfessor[] = [
  {
    id: "encontros",
    destaque: "A cada 14 dias",
    titulo: "Encontros ao vivo",
    texto: "Com o Marcus e toda a turma.",
  },
  {
    id: "diagnostico",
    destaque: "38 perguntas",
    titulo: "Diagnóstico",
    texto: "O seu edital e a sua rotina, antes de qualquer plano.",
  },
  {
    id: "planejamento",
    destaque: "1 a 1 com o Marcus",
    titulo: "Planejamento individualizado",
    texto: "O professor monta o seu cronograma.",
  },
  {
    id: "chat",
    destaque: "Texto e foto",
    titulo: "Chat com o professor",
    texto: "Direto com o Marcus, sempre que travar.",
  },
  {
    id: "checkin",
    destaque: "Toda semana",
    titulo: "Check-in",
    texto: "Três perguntas, lidas junto com os seus números.",
  },
  {
    id: "alertas",
    destaque: "3 dias sem estudar",
    titulo: "Alertas",
    texto: "O professor é avisado e chama você de volta.",
  },
];

export const materialIncluso = [
  { id: "resumos", titulo: "Resumos", texto: "Todo o conteúdo do edital, condensado" },
  { id: "flashcards", titulo: "Flashcards", texto: "Baralhos prontos do que mais cai" },
  { id: "guia", titulo: "Guia de Estudos", texto: "A ordem de estudo e o peso de cada matéria" },
  { id: "cronograma", titulo: "Cronograma Interativo", texto: "O seu plano do dia, em blocos" },
];

export const passosMentoria = [
  {
    titulo: "Você responde",
    texto: "Um questionário de 38 perguntas sobre a sua rotina, o seu nível e o seu edital.",
    imagem: "/mentoria/passo-1-questionario.webp",
    alt: "Questionário inicial da mentoria, com as perguntas sobre o objetivo na PRF",
  },
  {
    titulo: "O professor monta",
    texto: "O Marcus monta o seu cronograma a partir das suas respostas, com as revisões do método na data certa.",
    imagem: "/mentoria/passo-2-cronograma.webp",
    alt: "Cronograma montado pelo professor, com os blocos de estudo de quatro dias",
  },
  {
    titulo: "Chat com o professor",
    texto: "Chat privado com o Marcus dentro da plataforma, por texto e foto, sempre que travar.",
    imagem: "/mentoria/passo-3-chat.webp",
    alt: "Conversa entre aluno e Marcus no chat da plataforma",
  },
  {
    titulo: "Toda semana",
    texto: "Check-in de três perguntas, que o professor lê junto com os seus números reais da semana.",
    imagem: "/mentoria/passo-4-checkin.webp",
    alt: "Check-in da semana com as perguntas sobre o cumprimento do cronograma",
  },
];

export const depoimentosPlataforma = [
  { src: "/mentoria/depoimento-1.webp", w: 546, h: 839 },
  { src: "/mentoria/depoimento-2.webp", w: 546, h: 813 },
  { src: "/mentoria/depoimento-3.webp", w: 546, h: 774 },
  { src: "/mentoria/depoimento-4.webp", w: 546, h: 764 },
];

export const faqMentoria = [
  {
    id: "diferenca-projeto",
    pergunta: "Qual a diferença entre a Mentoria e o Projeto?",
    resposta:
      "O Projeto libera o material e a Plataforma completa, e você segue o Cronograma Interativo por conta própria. Na Mentoria vem tudo isso e mais o professor: o Marcus monta o seu cronograma a partir do seu diagnóstico, responde no chat, lê o seu check-in toda semana e faz encontros ao vivo com a turma a cada 14 dias.",
  },
  {
    id: "encontros",
    pergunta: "Os encontros ao vivo são individuais?",
    resposta:
      "Não. Os encontros são com o Marcus e toda a turma, a cada 14 dias. O que é individual é o planejamento: o seu cronograma é montado pra você, a partir das suas respostas.",
  },
  {
    id: "duracao",
    pergunta: "O que muda entre 3 e 6 meses?",
    resposta:
      "Só a duração. O acompanhamento é o mesmo nas duas: no de 3 meses são cerca de 6 encontros ao vivo, no de 6 meses cerca de 12.",
  },
  {
    id: "acesso",
    pergunta: "Como acesso depois da compra?",
    resposta:
      "Confirmada a compra, você recebe um e-mail para definir a sua senha. Com a senha criada, é só entrar em app.cerradoconcursos.com.br. Se o link não funcionar, cadastre-se com o mesmo e-mail da compra ou redefina a senha.",
  },
  {
    id: "garantia",
    pergunta: "Tem garantia?",
    resposta:
      "Sim. Garantia de sete dias por arrependimento, conforme o Código de Defesa do Consumidor.",
  },
];
