import Image from "next/image";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { planosMentoria, type CarreiraInfo } from "@/data/mentoria";

const maisBarato = planosMentoria.reduce((a, b) => (a.preco <= b.preco ? a : b));

// Hero da /mentoria: promessa à esquerda; à direita o painel do app com uma
// mensagem do Marcus por cima (o texto é o mesmo do print do chat). O balão é
// HTML, não imagem, pra ficar nítido em qualquer tela.
export function MentoriaHero({ carreira }: { carreira: CarreiraInfo }) {
  return (
    <section className="grain relative overflow-hidden pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-24 lg:pt-20">
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex animate-fade-in items-center gap-2.5 rounded-full bg-[var(--accent)]/12 py-1 pl-1 pr-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--accent-soft)] ring-1 ring-[var(--accent)]/30">
              <span className="relative h-6 w-6 overflow-hidden rounded-full bg-white">
                <Image src={carreira.brasao} alt="" fill sizes="24px" className="object-contain" />
              </span>
              Mentoria Cerrado · {carreira.sigla}
            </span>

            <h1 className="mt-6 animate-fade-up font-display text-[2.5rem] leading-[1.05] tracking-[-0.015em] text-[var(--ink)] sm:text-5xl lg:text-[3.75rem]">
              O caminho mais rápido para a aprovação na{" "}
              <span className="whitespace-nowrap text-[var(--accent)]">{carreira.sigla}.</span>
            </h1>

            <p
              className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-[var(--neutral)] sm:text-lg"
              style={{ animationDelay: "0.15s" }}
            >
              Todo o material, um cronograma montado pelo Marcus a partir das suas respostas e{" "}
              <span className="text-[var(--ink)]">o professor junto toda semana.</span>
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: "0.3s" }}
            >
              <a
                href="#investimento"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[var(--paper)] shadow-lg shadow-black/25 transition-colors hover:bg-[var(--accent-soft)] sm:text-base"
              >
                Quero minha vaga
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center rounded-md px-5 py-3.5 text-sm font-medium text-[var(--ink-soft)] ring-1 ring-[var(--line-strong)] transition-colors hover:text-[var(--ink)] hover:ring-[var(--neutral-soft)] sm:text-base"
              >
                Como funciona
              </a>
            </div>

            <p
              className="mt-6 animate-fade-up text-sm text-[var(--neutral)]"
              style={{ animationDelay: "0.4s" }}
            >
              A partir de{" "}
              <span className="font-medium text-[var(--ink)]">
                {maisBarato.parcelas}x R$ {maisBarato.parcela}
              </span>{" "}
              · encontros ao vivo a cada 14 dias
            </p>
          </div>

          <div className="relative animate-fade-up lg:col-span-6" style={{ animationDelay: "0.2s" }}>
            <div className="relative overflow-hidden rounded-2xl bg-[#0E0E0E] shadow-2xl shadow-black/50 ring-1 ring-[var(--line-strong)]">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src="/mentoria/app-dashboard.webp"
                  alt="Painel da Plataforma Cerrado com a missão do dia, as horas estudadas e a sequência de dias"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Check-in da semana */}
            <div className="absolute -top-4 right-3 flex items-center gap-2.5 rounded-xl bg-[#FBF8F1] px-3.5 py-2.5 text-[#2B1D12] shadow-xl shadow-black/40 sm:-right-4 sm:-top-5">
              <CheckCircle2 className="h-5 w-5 text-[#3E8E5E]" strokeWidth={2} />
              <span className="leading-tight">
                <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#8A7360]">
                  Check-in da semana
                </span>
                <span className="block text-[13px] font-medium">Cumpri a maior parte</span>
              </span>
            </div>

            {/* Mensagem do professor */}
            <div className="absolute -bottom-16 left-3 right-10 max-w-sm rounded-2xl bg-[#FBF8F1] p-4 text-[#2B1D12] shadow-2xl shadow-black/50 sm:-bottom-14 sm:-left-6 sm:right-auto">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C8A25C] text-sm font-semibold text-[#2B1D12]">
                  M
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold">Marcus</span>
                  <span className="block text-[11px] text-[#8A7360]">Seu professor · chat privado</span>
                </span>
              </div>
              <p className="mt-3 text-[13px] leading-snug sm:text-sm">
                Seu cronograma está pronto. Deixei Português e Trânsito na frente, que pesam mais
                na prova. Qualquer ajuste, me chame aqui.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
