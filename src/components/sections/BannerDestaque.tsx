import { ArrowRight } from "lucide-react";
import { planosMentoria } from "@/data/mentoria";

const maisBarato = planosMentoria.reduce((a, b) => (a.preco <= b.preco ? a : b));

// Faixa logo abaixo do hero da home. Desde o lançamento (30/11/2026) destaca
// a Mentoria Cerrado e desce até os cards dela; antes era o Projeto PRF.
export function BannerDestaque() {
  return (
    <section aria-label="Em destaque">
      {/* Âncora nativa: os cards das mentorias (PRF e PM-GO) estão logo
          abaixo, na seção #mentoria. O <Link> do Next não rola de novo se a
          URL já está no hash. */}
      <a
        href="#mentoria"
        className="group block bg-[#A23420] hover:bg-[#852916] transition-colors"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3.5">
            {/* Tag */}
            <span className="flex items-center gap-2 shrink-0">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--paper)]/90 animate-pulse"
              />
              <span className="text-[10px] uppercase tracking-[0.18em] font-medium text-[var(--paper)]/80 whitespace-nowrap">
                Em destaque
              </span>
            </span>

            <span aria-hidden="true" className="hidden sm:inline-block w-px h-4 bg-[var(--paper)]/25" />

            {/* Título + detalhe */}
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
              <span className="font-display text-base sm:text-lg text-[var(--paper)] tracking-tight">
                Mentoria Cerrado
              </span>
              <span className="text-xs sm:text-sm text-[var(--paper)]/75">
                PRF e PM-GO · o professor junto toda semana · a partir de{" "}
                {maisBarato.parcelas}x R$&nbsp;{maisBarato.parcela}
              </span>
            </p>

            {/* CTA */}
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--paper)] whitespace-nowrap">
              Ver a Mentoria
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </div>
      </a>
    </section>
  );
}
