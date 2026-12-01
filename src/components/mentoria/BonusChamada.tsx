"use client";

import { Gift } from "lucide-react";
import { useBonus } from "./useBonus";

// Aviso do bônus do lançamento na chamada da home. Some junto com o prazo.
export function BonusChamada() {
  const { ativo, bonus } = useBonus();
  if (!ativo) return null;

  return (
    <p className="mt-5 inline-flex w-fit items-center gap-2.5 rounded-lg bg-[var(--accent)]/12 px-3.5 py-2.5 text-sm font-medium text-[var(--accent-soft)] ring-1 ring-[var(--accent)]/30">
      <Gift className="h-4 w-4 shrink-0" strokeWidth={2} />
      {bonus.texto} no plano de 6 meses até {bonus.prazo}
    </p>
  );
}
