import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FaixaBonus } from "@/components/mentoria/FaixaBonus";
import { MentoriaChamada } from "@/components/sections/MentoriaChamada";

export const metadata: Metadata = {
  title: "Mentoria Cerrado",
  description:
    "Mentoria do Marcus Nery para PRF e PM-GO: cronograma montado pelo professor, chat direto, check-in semanal e encontros ao vivo a cada 14 dias.",
};

// /mentoria sem carreira: escolha entre as mentorias (/mentoria/prf,
// /mentoria/pm-go). Mantém vivos os links que já circularam pra /mentoria.
export default function MentoriaEscolhaPage() {
  return (
    <>
      <FaixaBonus />
      <Header />
      <main className="flex-1">
        <MentoriaChamada />
      </main>
      <Footer />
    </>
  );
}
