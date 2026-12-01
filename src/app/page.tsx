import { Header } from "@/components/sections/Header";
import { FaixaOferta } from "@/components/sections/FaixaOferta";
import { Hero } from "@/components/sections/Hero";
import { BannerDestaque } from "@/components/sections/BannerDestaque";
import { BarraAprovacoes } from "@/components/sections/BarraAprovacoes";
import { Sobre } from "@/components/sections/Sobre";
// import { AulaGratuita } from "@/components/sections/AulaGratuita";
import { Trilhas } from "@/components/sections/Trilhas";
import { MentoriaChamada } from "@/components/sections/MentoriaChamada";
import { Concursos } from "@/components/sections/Concursos";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { FAQ } from "@/components/sections/FAQ";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <FaixaOferta produto="Projetos PRF e PM-GO" />
      <Header />
      <main className="flex-1">
        <Hero />
        <BannerDestaque />
        <MentoriaChamada />
        <Trilhas />
        <Sobre />
        <BarraAprovacoes />
        {/* <AulaGratuita /> */}
        <Concursos />
        <Depoimentos />
        <CTAFinal />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
