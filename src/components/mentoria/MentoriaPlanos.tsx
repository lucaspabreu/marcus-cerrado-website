"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Gift, Lock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  carreirasMentoria,
  planosMentoria,
  type CarreiraInfo,
  type PlanoMentoria,
} from "@/data/mentoria";
import { faixaAtual } from "@/data/precos";
import { cn } from "@/lib/utils";
import { useBonus } from "./useBonus";

const reais = (n: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const inclusos = [
  "Cronograma montado pelo Marcus",
  "Chat, check-in semanal e alertas",
  "Resumos, Flashcards, Guia e Cronograma",
];

// Preços da mentoria de uma carreira (a da página /mentoria/[id]): os dois
// planos com o checkout dela, o Projeto da mesma carreira como alternativa e
// um atalho pra mentoria das outras carreiras.
export function MentoriaPlanos({ carreira }: { carreira: CarreiraInfo }) {
  const { ativo: bonusAtivo, bonus } = useBonus();
  const outras = carreirasMentoria.filter((c) => c.id !== carreira.id);

  return (
    <section id="investimento" className="scroll-mt-16 bg-[var(--band)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Investimento</span>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Garanta sua vaga na{" "}
            <span className="text-[var(--accent)]">
              Mentoria <span className="whitespace-nowrap">{carreira.sigla}.</span>
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--neutral)] sm:text-lg">
            Duas durações, o mesmo acompanhamento. Encontros ao vivo a cada 14 dias nas duas.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2 md:gap-5">
          {planosMentoria.map((plano) => (
            <CartaoPlano
              key={plano.id}
              plano={plano}
              carreira={carreira}
              destaque={plano.id === "6m"}
              comBonus={bonusAtivo && plano.id === bonus.plano}
              textoBonus={bonus.texto}
              prazoBonus={bonus.prazo}
            />
          ))}
        </div>

        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--neutral)] sm:text-sm">
          <li className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-soft)]" strokeWidth={1.75} />
            Garantia de 7 dias
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-[var(--accent-soft)]" strokeWidth={1.75} />
            Pagamento seguro pela Hotmart
          </li>
        </ul>

        {/* Alternativa sem o professor */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-[var(--line-strong)] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--neutral)]">
                Não quer a mentoria?
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-tight text-[var(--ink)]">
                Projeto {carreira.sigla}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--neutral)] sm:text-base">
                Todo o material e a Plataforma completa por 12 meses, sem o acompanhamento do
                professor.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <p className="md:text-right">
                <span className="font-display text-2xl text-[var(--ink)]">
                  {faixaAtual.parcelas}x R$ {faixaAtual.parcela}
                </span>
                <span className="block text-sm text-[var(--neutral)]">
                  ou R$ {reais(faixaAtual.preco)} à vista
                </span>
              </p>
              <Link
                href={`/concursos/${carreira.id}#investimento`}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-soft)] hover:text-[var(--ink)]"
              >
                Ver o Projeto {carreira.sigla}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Atalho pra quem caiu na carreira errada */}
        {outras.map((o) => (
          <Link
            key={o.id}
            href={`/mentoria/${o.id}#investimento`}
            className="group mx-auto mt-4 flex max-w-4xl items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--line-strong)] px-6 py-4 transition-colors hover:border-[var(--accent)]/60 sm:px-8"
          >
            <span className="flex items-center gap-3 text-sm text-[var(--neutral)] sm:text-base">
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-white">
                <Image src={o.brasao} alt="" fill sizes="28px" className="object-contain" />
              </span>
              <span>
                Vai prestar <span className="font-medium text-[var(--ink)]">{o.sigla}</span>? Veja
                a Mentoria {o.sigla}.
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--accent-soft)] transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        ))}
      </Container>
    </section>
  );
}

function CartaoPlano({
  plano,
  carreira,
  destaque,
  comBonus,
  textoBonus,
  prazoBonus,
}: {
  plano: PlanoMentoria;
  carreira: CarreiraInfo;
  destaque: boolean;
  comBonus: boolean;
  textoBonus: string;
  prazoBonus: string;
}) {
  const mesesTotais = plano.meses + (comBonus ? 1 : 0);
  const porMes = Math.round(plano.preco / mesesTotais);

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-8",
        destaque
          ? "bg-[var(--bg-elevated)] ring-2 ring-[var(--accent)] shadow-2xl shadow-[var(--accent)]/10"
          : "bg-[var(--bg-elevated)] ring-1 ring-[var(--line-strong)]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--accent-soft)]">
          {plano.meses} meses
        </p>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg)] py-1 pl-1 pr-3 text-xs font-medium text-[var(--ink)] ring-1 ring-[var(--line-strong)]">
          <span className="relative h-5 w-5 overflow-hidden rounded-full bg-white">
            <Image src={carreira.brasao} alt="" fill sizes="20px" className="object-contain" />
          </span>
          Mentoria {carreira.sigla}
        </span>
      </div>

      {destaque && !comBonus && (
        <p className="mt-4 w-fit rounded-full bg-[var(--accent)]/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--accent-soft)]">
          Menor custo por mês
        </p>
      )}

      {comBonus && (
        <p className="mt-4 flex items-center gap-2.5 rounded-lg bg-[var(--accent)] px-3.5 py-2.5 text-sm font-medium text-[var(--paper)]">
          <Gift className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span>
            {textoBonus} até {prazoBonus}
          </span>
        </p>
      )}

      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-lg text-[var(--neutral)]">{plano.parcelas}x</span>
        <span className="font-display text-5xl tracking-tight text-[var(--ink)] sm:text-[3.5rem]">
          R$ {plano.parcela}
        </span>
      </p>
      <p className="mt-1 text-base text-[var(--ink-soft)]">ou R$ {reais(plano.preco)} à vista</p>
      <p className="mt-1 text-xs text-[var(--neutral-soft)]">
        Cerca de R$ {porMes} por mês de mentoria
        {comBonus && `, contando o mês de bônus`}
      </p>

      <div className="my-6 h-px bg-[var(--line)]" />

      <ul className="mb-8 space-y-3 text-sm sm:text-[15px]">
        <li className="flex items-start gap-3 text-[var(--ink)]">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.5} />
          <span className="font-medium">
            {plano.encontros}
            {comBonus && <span className="text-[var(--accent-soft)]"> + 1 mês</span>}
          </span>
        </li>
        {inclusos.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[var(--ink-soft)]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.5} />
            {item}
          </li>
        ))}
      </ul>

      <a
        href={plano.checkout[carreira.id]}
        className={cn(
          "group/btn mt-auto inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-base font-medium transition-colors",
          destaque
            ? "bg-[var(--accent)] text-[var(--paper)] shadow-lg shadow-[var(--accent)]/20 hover:bg-[var(--accent-deep)]"
            : "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--paper)]"
        )}
        aria-label={`Quero a Mentoria ${carreira.sigla} de ${plano.meses} meses`}
      >
        Quero a de {plano.meses} meses
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          strokeWidth={2}
        />
      </a>
      <p className="mt-3 text-center text-xs text-[var(--neutral)]">
        Mentoria {carreira.sigla} · {carreira.nome}
      </p>
    </div>
  );
}
