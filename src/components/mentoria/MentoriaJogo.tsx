import Image from "next/image";
import { Container } from "@/components/ui/Container";

const telas = [
  {
    src: "/mentoria/app-ranking.webp",
    alt: "Ranking semanal da turma da PRF, com o pódio dos três primeiros",
    titulo: "Ranking da semana",
    texto: "Quem estuda pontua. Toda segunda, quem subiu ganha pegadas.",
  },
  {
    src: "/mentoria/app-mascote.webp",
    alt: "Tela de personalizar o mascote, com a patente de Recruta e o saldo de pegadas",
    titulo: "Mascote e patentes",
    texto: "Você sobe de Recruta a Sargento estudando. A farda vem da patente.",
  },
];

// Gamificação da plataforma: dois prints lado a lado.
export function MentoriaJogo() {
  return (
    <section className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="max-w-3xl">
          <span className="eyebrow">A plataforma</span>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Estudar vira jogo.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--neutral)] sm:text-lg">
            Ranking semanal da sua turma, patentes e um mascote que você personaliza com o que
            ganha estudando.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          {telas.map((t) => (
            <figure key={t.src}>
              <div className="relative aspect-[1760/1100] overflow-hidden rounded-2xl bg-[#F4F1EA] ring-1 ring-[var(--line-strong)]">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block font-display text-xl tracking-tight text-[var(--ink)]">
                  {t.titulo}
                </span>
                <span className="mt-1 block text-sm text-[var(--neutral)] sm:text-base">{t.texto}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
