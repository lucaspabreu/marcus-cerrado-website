import { Container } from "@/components/ui/Container";
import { efetivoPRF, noticiasConcursos } from "@/data/mentoria";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("pt-BR");

// Por que agora: efetivo previsto da PRF (uma série, barras verticais com o
// valor em cima, "Hoje" em cinza como base) e as notícias do mês.
export function MentoriaPorQueAgora() {
  const max = Math.max(...efetivoPRF.map((e) => e.valor));
  const novas = efetivoPRF[efetivoPRF.length - 1].valor - efetivoPRF[0].valor;

  return (
    <section id="por-que-agora" className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="max-w-3xl">
          <span className="eyebrow">Por que agora</span>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            A PRF quer <span className="text-[var(--accent)]">dobrar de tamanho</span> até 2030.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <figure className="flex flex-col rounded-2xl bg-[var(--bg-elevated)] p-6 ring-1 ring-[var(--line)] sm:p-8 lg:col-span-6">
            <figcaption className="text-sm text-[var(--neutral)]">
              Efetivo da PRF previsto no Estudo de Impacto Orçamentário, com posses escalonadas.
            </figcaption>

            <div className="mt-8 flex h-60 items-end gap-2 border-b border-[var(--line-strong)] sm:h-72 sm:gap-4">
              {efetivoPRF.map((e, i) => (
                <div key={e.rotulo} className="flex h-full flex-1 flex-col justify-end">
                  <span
                    className={cn(
                      "mb-2 text-center font-display text-base sm:text-xl",
                      i === 0 ? "text-[var(--neutral)]" : "text-[var(--ink)]"
                    )}
                  >
                    {fmt(e.valor)}
                  </span>
                  <span
                    className={cn(
                      "block rounded-t-[4px]",
                      i === 0 ? "bg-[var(--line-strong)]" : "bg-[var(--accent)]"
                    )}
                    style={{ height: `${(e.valor / max) * 78}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2 sm:gap-4">
              {efetivoPRF.map((e) => (
                <span key={e.rotulo} className="flex-1 text-center text-xs font-medium text-[var(--neutral)] sm:text-sm">
                  {e.rotulo}
                </span>
              ))}
            </div>

            <p className="mt-8 rounded-xl bg-[var(--bg)] px-5 py-4 text-sm font-medium text-[var(--ink)] ring-1 ring-[var(--line)] sm:text-base">
              {fmt(Math.round(novas / 1000))} mil vagas novas em três anos.{" "}
              <span className="text-[var(--accent-soft)]">O concurso de 2027 é a porta.</span>
            </p>
          </figure>

          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl tracking-tight text-[var(--ink)] sm:text-3xl">
              Não é boato. É documento.
            </h3>
            <p className="mt-2 text-sm text-[var(--neutral)] sm:text-base">
              Cinco fatos publicados em novembro.
            </p>
            <ul className="mt-6 space-y-2.5">
              {noticiasConcursos.map((n) => (
                <li
                  key={n.data + n.texto}
                  className="flex items-center gap-4 rounded-xl border border-[var(--line)] px-4 py-3.5 sm:px-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-soft)]">
                      {n.data} · {n.orgao}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-[var(--ink-soft)] sm:text-[15px]">
                      {n.texto}
                    </span>
                  </span>
                  <span className="shrink-0 font-display text-lg text-[var(--ink)] sm:text-xl">
                    {n.valor}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
