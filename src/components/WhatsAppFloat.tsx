"use client";

import { usePathname } from "next/navigation";
import { ofertaConcursos } from "@/data/produtos";
import { carreirasMentoria } from "@/data/mentoria";
import { mensagemMentoria, whatsappHref } from "@/lib/whatsapp";

// WhatsApp floating support button.
// O número fica em lib/whatsapp.ts; as mensagens ficam aqui.
const DEFAULT_MESSAGE =
  "Olá! Vim pelo site do Cerrado Concursos e gostaria de tirar uma dúvida.";

// Monta a mensagem do WhatsApp de acordo com a página atual.
// Em /concursos/[id], identifica a carreira e cita ela na mensagem.
// Em /mentoria/[id], cita a mentoria da carreira.
function buildMessage(pathname: string): string {
  const mentoria = pathname.match(/^\/mentoria(?:\/([^/]+))?/);
  if (mentoria) {
    const carreira = carreirasMentoria.find((c) => c.id === mentoria[1]);
    return mensagemMentoria(carreira?.sigla);
  }
  const match = pathname.match(/^\/concursos\/([^/]+)/);
  if (match) {
    const concurso = ofertaConcursos.find((c) => c.id === match[1]);
    if (concurso) {
      return `Olá! Vim pelo site do Cerrado Concursos e gostaria de saber mais sobre os materiais de ${concurso.sigla} (${concurso.nome}).`;
    }
  }
  return DEFAULT_MESSAGE;
}

// Rotas em que o botão flutuante não aparece (a página já tem o próprio
// CTA de suporte).
const ROTAS_SEM_FLOAT = ["/como-acessar-seu-material"];

export function WhatsAppFloat() {
  const pathname = usePathname() ?? "";
  if (ROTAS_SEM_FLOAT.some((rota) => pathname.startsWith(rota))) return null;

  const message = buildMessage(pathname);
  const href = whatsappHref(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Suporte via WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 inline-flex items-center justify-center rounded-full bg-[#25D366] p-4 text-white shadow-lg shadow-black/20 hover:bg-[#1ebe5a] hover:shadow-xl transition-all duration-200"
    >
      {/* WhatsApp glyph */}
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
      </svg>
    </a>
  );
}
