import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Autoridade } from "@/components/sections/Autoridade";
import { PlataformaCerrado } from "@/components/sections/PlataformaCerrado";
import { FaixaBonus } from "@/components/mentoria/FaixaBonus";
import { MentoriaHero } from "@/components/mentoria/MentoriaHero";
import { MentoriaInclui } from "@/components/mentoria/MentoriaInclui";
import { MentoriaPassos } from "@/components/mentoria/MentoriaPassos";
import { MentoriaJogo } from "@/components/mentoria/MentoriaJogo";
import { MentoriaDepoimentos } from "@/components/mentoria/MentoriaDepoimentos";
import { MentoriaPorQueAgora } from "@/components/mentoria/MentoriaPorQueAgora";
import { MentoriaPlanos } from "@/components/mentoria/MentoriaPlanos";
import { MentoriaSuporte } from "@/components/mentoria/MentoriaSuporte";
import { MentoriaFAQ } from "@/components/mentoria/MentoriaFAQ";
import { carreirasMentoria } from "@/data/mentoria";
import type { RecursoPlataforma } from "@/data/plataforma";

export const dynamicParams = false;

export function generateStaticParams() {
  return carreirasMentoria.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const carreira = carreirasMentoria.find((c) => c.id === id);
  if (!carreira) return {};
  return {
    title: `Mentoria ${carreira.sigla}`,
    description: `Mentoria do Marcus Nery para a ${carreira.sigla} (${carreira.nome}): cronograma montado pelo professor, chat direto, check-in semanal e encontros ao vivo a cada 14 dias.`,
  };
}

// Prints do visual novo do app (os da página de concurso ainda são os antigos).
// Todos são da turma PRF — na página da PM-GO entra uma nota avisando.
const telasPlataforma: RecursoPlataforma[] = [
  {
    id: "painel",
    titulo: "Painel do dia",
    descricao: "Você abre e já sabe o que estudar hoje.",
    imagem: "/mentoria/app-dashboard.webp",
    alt: "Painel com a missão do dia, horas estudadas e sequência de dias",
  },
  {
    id: "cronograma",
    titulo: "Cronograma",
    descricao: "Blocos de 30 minutos. Marcar o bloco já registra o estudo.",
    imagem: "/mentoria/app-cronograma.webp",
    alt: "Cronograma com os blocos de estudo de quatro dias e o progresso da preparação",
  },
  {
    id: "resumos",
    titulo: "Resumos",
    descricao: "O edital condensado, com leitor no app e download do seu exemplar.",
    imagem: "/mentoria/app-resumos.webp",
    alt: "Resumo de Direito Constitucional aberto no leitor da plataforma",
  },
  {
    id: "flashcards",
    titulo: "Flashcards",
    descricao: "Repetição espaçada com o deck oficial, decks próprios e importação do Anki.",
    imagem: "/mentoria/app-flashcards.webp",
    alt: "Tela de flashcards com o mapa de calor de revisões e o deck oficial",
  },
  {
    id: "guia",
    titulo: "Guia de Estudos",
    descricao: "A prova, as prioridades da banca e o edital verticalizado.",
    imagem: "/mentoria/app-guia.webp",
    alt: "Guia de estudos com o peso de cada bloco na prova",
  },
  {
    id: "discursiva",
    titulo: "Discursiva",
    descricao: "Trilha de nove etapas, da aula do método à correção.",
    imagem: "/mentoria/app-discursiva.webp",
    alt: "Trilha da prova discursiva com as nove etapas",
  },
];

export default async function MentoriaCarreiraPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const carreira = carreirasMentoria.find((c) => c.id === id);
  if (!carreira) notFound();

  const ehPRF = carreira.id === "prf";
  const notaTelas = ehPRF
    ? undefined
    : `Telas de exemplo da turma PRF. Na Mentoria ${carreira.sigla}, o conteúdo é o do seu edital.`;

  return (
    <>
      <FaixaBonus />
      <Header />
      <main className="flex-1">
        <MentoriaHero carreira={carreira} />
        <MentoriaInclui sigla={carreira.sigla} />
        <MentoriaPassos nota={notaTelas} />
        <PlataformaCerrado
          recursos={telasPlataforma}
          proporcao="16/9"
          titulo="Onde o método vira rotina."
          nota={notaTelas}
        />
        <MentoriaJogo />
        <MentoriaDepoimentos />
        <Autoridade sigla={carreira.sigla} />
        {/* Gráfico e notícias são da PRF; a PM-GO ainda não tem os dela */}
        {ehPRF && <MentoriaPorQueAgora />}
        <MentoriaPlanos carreira={carreira} />
        <MentoriaSuporte sigla={carreira.sigla} />
        <MentoriaFAQ />
      </main>
      <Footer />
    </>
  );
}
