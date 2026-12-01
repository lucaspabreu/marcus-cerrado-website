import Link from "next/link";
import { Section } from "../ui/Section";
import { BonusChamada } from "@/components/mentoria/BonusChamada";
import { carreirasMentoria, planosMentoria } from "@/data/mentoria";

const maisBarato = planosMentoria.reduce((a, b) => (a.preco <= b.preco ? a : b));

// Chamada pras mentorias: um card por carreira, no formato dos cards de
// Materiais (mesmo banner, de data/produtos.ts; o selo "Mentoria" e o título
// diferenciam). Cada card leva à página da mentoria daquela carreira. Usada na
// home e em /mentoria.
export function MentoriaChamada() {
  return (
    <Section
      id="mentoria"
      eyebrow="Acompanhamento com o professor"
      title={<span className="text-[var(--accent-soft)]">Mentoria Cerrado.</span>}
      intro={
        <>
          Todo o material, um plano montado pra você e{" "}
          <span className="text-[var(--accent-soft)]">o Marcus acompanhando a sua semana.</span>
        </>
      }
      containerSize="wide"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
        {carreirasMentoria.map((c) => (
          <Link
            key={c.id}
            href={`/mentoria/${c.id}`}
            aria-label={`Ver a Mentoria ${c.sigla} — ${c.nome}`}
            className="group/mentoria relative flex h-full flex-col overflow-hidden rounded-lg border border-[var(--accent)] bg-[var(--bg-elevated)] text-left shadow-[0_10px_30px_-12px_rgba(181,83,42,0.35)] ring-1 ring-[var(--accent)]/40 transition-all duration-200 hover:ring-2 hover:ring-[var(--accent)]"
          >
            {/* BANNER */}
            <div
              className="relative aspect-[1284/508] overflow-hidden"
              style={{
                backgroundImage: `url(${c.imagem})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className="absolute right-3 top-3 z-10 inline-flex items-center rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--paper)] shadow-lg shadow-black/20">
                Mentoria
              </span>
            </div>

            {/* CONTEÚDO */}
            <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.brasao} alt="" className="h-full w-full object-contain" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-2xl leading-tight text-[var(--ink)] sm:text-3xl">
                    Mentoria {c.sigla}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-[var(--neutral)]">{c.nome}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
                Cronograma montado pelo Marcus, chat com o professor, check-in toda semana e
                encontros ao vivo a cada 14 dias.
              </p>

              <div className="mt-auto flex flex-col items-start gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[var(--neutral)]">
                  A partir de{" "}
                  <span className="font-medium text-[var(--ink)]">
                    {maisBarato.parcelas}x R$ {maisBarato.parcela}
                  </span>
                </p>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] transition-colors group-hover/mentoria:bg-[var(--accent-deep)]">
                  Quero a mentoria
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/mentoria:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <BonusChamada />
    </Section>
  );
}
