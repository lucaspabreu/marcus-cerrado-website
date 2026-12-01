"use client";

import { Container } from "@/components/ui/Container";
import { useBonus } from "./useBonus";

// Faixa fina no topo da /mentoria enquanto o bônus do lançamento vale.
// Mesmo desenho da FaixaOferta da home, com dias no cronômetro.
export function FaixaBonus() {
  const { ativo, restante, bonus } = useBonus({ comRelogio: true });
  if (!ativo) return null;

  return (
    <div className="bg-[#A23420] text-[var(--paper)]">
      <Container size="wide">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 py-2.5 sm:justify-between">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="hidden items-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--paper)]/80 sm:inline-flex">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--paper)]/90"
              />
              Lançamento
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-[var(--paper)]/25 sm:inline-block" />
            <span className="text-sm text-[var(--paper)]/85 sm:text-[15px]">
              <strong className="font-semibold text-[var(--paper)]">{bonus.texto}</strong> na
              mentoria de 6 meses
              <span className="hidden md:inline"> até {bonus.prazo}</span>
            </span>
          </p>

          <p className="flex items-center gap-x-3 whitespace-nowrap">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--paper)]/80">
              Termina em
            </span>
            <span
              role="timer"
              className="font-mono inline-flex items-baseline gap-x-2 text-sm font-semibold tabular-nums sm:text-[15px]"
            >
              {restante && restante.d > 0 && <Unidade valor={String(restante.d)} sufixo="d" />}
              <Unidade valor={restante?.h} sufixo="h" />
              <Unidade valor={restante?.m} sufixo="min" />
              <Unidade valor={restante?.s} sufixo="s" />
            </span>
          </p>
        </div>
      </Container>
    </div>
  );
}

function Unidade({ valor, sufixo }: { valor?: string; sufixo: string }) {
  return (
    <span className="inline-flex items-baseline">
      <span>{valor ?? "--"}</span>
      <span className="ml-0.5 text-[10px] font-medium text-[var(--paper)]/70">{sufixo}</span>
    </span>
  );
}
