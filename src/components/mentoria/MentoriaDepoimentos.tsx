import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { depoimentosPlataforma } from "@/data/mentoria";

// Prints de WhatsApp de quem testou a plataforma (nomes já borrados na
// imagem). Carrossel com snap no celular, quatro colunas no desktop.
export function MentoriaDepoimentos() {
  return (
    <section id="depoimentos" className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Depoimentos</span>
            <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
              Quem já testou a plataforma.
            </h2>
          </div>
          <Link
            href="/resultados"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent-soft)] hover:text-[var(--ink)]"
          >
            Ver aprovações de alunos
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:items-start lg:gap-4 lg:overflow-visible lg:px-0">
          {depoimentosPlataforma.map((d, i) => (
            <li
              key={d.src}
              className="w-[78%] shrink-0 snap-start overflow-hidden rounded-xl bg-[#0B0B0B] ring-1 ring-[var(--line-strong)] sm:w-[46%] lg:w-auto"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.src}
                alt={`Depoimento ${i + 1} de aluno sobre a Plataforma Cerrado, em print de WhatsApp`}
                width={d.w}
                height={d.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
