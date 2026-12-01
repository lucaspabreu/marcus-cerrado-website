import {
  BellRing,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileText,
  Layers,
  ListChecks,
  Map as MapIcon,
  MessageCircle,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { materialIncluso, professorJunto } from "@/data/mentoria";

const iconesProfessor: Record<string, LucideIcon> = {
  encontros: Video,
  diagnostico: ClipboardList,
  planejamento: CalendarCheck,
  chat: MessageCircle,
  checkin: ListChecks,
  alertas: BellRing,
};

const iconesMaterial: Record<string, LucideIcon> = {
  resumos: FileText,
  flashcards: Layers,
  guia: MapIcon,
  cronograma: CalendarDays,
};

// O que vem na mentoria: primeiro o que só ela tem (o professor), em cartões
// grandes; depois o material, numa faixa compacta — é o mesmo do Projeto.
export function MentoriaInclui({ sigla }: { sigla: string }) {
  return (
    <section id="o-que-voce-ganha" className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="max-w-3xl">
          <span className="eyebrow">A mentoria</span>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Um plano seu e <span className="text-[var(--accent)]">o professor junto.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--neutral)] sm:text-lg">
            Encontro ao vivo, plano individual e acompanhamento toda semana.
          </p>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {professorJunto.map((item) => {
            const Icone = iconesProfessor[item.id] ?? MessageCircle;
            return (
              <li
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-[var(--bg-elevated)] p-6 ring-1 ring-[var(--line)] transition-colors hover:ring-[var(--accent)]/45 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] bg-[var(--accent)] opacity-70"
                />
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent-soft)] ring-1 ring-[var(--accent)]/25">
                  <Icone className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent-soft)]">
                  {item.destaque}
                </p>
                <h3 className="mt-1.5 font-display text-xl leading-tight tracking-tight text-[var(--ink)] sm:text-2xl">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--neutral)] sm:text-base">
                  {item.texto}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-2xl border border-dashed border-[var(--line-strong)] p-5 sm:p-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--neutral)]">
            E todo o material da {sigla}, na Plataforma Cerrado
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
            {materialIncluso.map((m) => {
              const Icone = iconesMaterial[m.id] ?? FileText;
              return (
                <li key={m.id} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--line)] text-[var(--ink-soft)]">
                    <Icone className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base tracking-tight text-[var(--ink)] sm:text-lg">
                      {m.titulo}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-[var(--neutral)] sm:text-sm">
                      {m.texto}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
