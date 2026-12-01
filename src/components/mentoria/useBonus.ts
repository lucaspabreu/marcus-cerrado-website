"use client";

import { useEffect, useState } from "react";
import { bonusMentoria } from "@/data/mentoria";

// Bônus do lançamento da mentoria (+1 mês no plano de 6 meses).
//
// O site é export estático: o HTML sai com o bônus se ele estava valendo na
// hora do build, e o navegador confere de novo ao montar e a cada segundo —
// passou do prazo, some na hora, sem precisar de deploy.

const alvoParse = Date.parse(bonusMentoria.encerraEm);
const alvo = Number.isNaN(alvoParse) ? null : alvoParse;

export interface Restante {
  d: number;
  h: string;
  m: string;
  s: string;
}

const dois = (n: number) => String(n).padStart(2, "0");

function calcular(): Restante | null {
  if (alvo === null) return null;
  const seg = Math.floor((alvo - Date.now()) / 1000);
  if (seg <= 0) return null;
  return {
    d: Math.floor(seg / 86400),
    h: dois(Math.floor((seg % 86400) / 3600)),
    m: dois(Math.floor((seg % 3600) / 60)),
    s: dois(seg % 60),
  };
}

const ativoNoBuild = bonusMentoria.ativo && alvo !== null && Date.now() < alvo;

export function useBonus({ comRelogio = false } = {}) {
  const [ativo, setAtivo] = useState(ativoNoBuild);
  // null até montar: o HTML estático sai com traços, sem congelar a hora do build.
  const [restante, setRestante] = useState<Restante | null>(null);

  useEffect(() => {
    if (!bonusMentoria.ativo || alvo === null) {
      setAtivo(false);
      return;
    }
    const tick = () => {
      const r = calcular();
      setAtivo(r !== null);
      if (comRelogio) setRestante(r);
      return r;
    };
    if (tick() === null) return;
    const id = window.setInterval(() => {
      if (tick() === null) window.clearInterval(id);
    }, comRelogio ? 1000 : 30000);
    return () => window.clearInterval(id);
  }, [comRelogio]);

  return { ativo, restante, bonus: bonusMentoria };
}
