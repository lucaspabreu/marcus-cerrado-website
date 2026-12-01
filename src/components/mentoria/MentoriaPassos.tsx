import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { passosMentoria } from "@/data/mentoria";

// Passo a passo da mentoria, cada passo com o print da tela correspondente.
// Grade 2×2 no desktop (cabe numa rolagem só), empilhado no celular.
export function MentoriaPassos({ nota }: { nota?: string }) {
  return (
    <section id="como-funciona" className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="max-w-3xl">
          <span className="eyebrow">Passo a passo</span>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Como funciona a mentoria.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--neutral)] sm:text-lg">
            Quatro passos, do primeiro dia até a rotina da semana.
          </p>
          {nota && <p className="mt-3 text-sm text-[var(--neutral-soft)]">{nota}</p>}
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          {passosMentoria.map((passo, i) => (
            <li
              key={passo.titulo}
              className="flex flex-col overflow-hidden rounded-2xl bg-[var(--bg-elevated)] ring-1 ring-[var(--line)]"
            >
              <div className="flex items-start gap-4 p-6 sm:gap-5 sm:p-7">
                <span className="font-display text-4xl leading-none text-[var(--accent)] sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--neutral)]">
                    Passo {i + 1} de {passosMentoria.length}
                  </p>
                  <h3 className="mt-1 font-display text-xl tracking-tight text-[var(--ink)] sm:text-2xl">
                    {passo.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--neutral)] sm:text-base">
                    {passo.texto}
                  </p>
                </div>
              </div>
              <div className="mt-auto px-4 pb-4 sm:px-5 sm:pb-5">
                <div className="relative aspect-[1416/963] overflow-hidden rounded-xl bg-[#F4F1EA] ring-1 ring-black/20">
                  <Image
                    src={passo.imagem}
                    alt={passo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
