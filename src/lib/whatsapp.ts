// Número do WhatsApp de suporte: 55 + DDD + número, sem espaços ou símbolos.
// Usado pelo botão flutuante (components/WhatsAppFloat.tsx) e por qualquer
// CTA de suporte nas páginas. Pra trocar o número, mexa só aqui.
export const WHATSAPP_NUMBER = "5566981289655";

/** Mensagem pronta das páginas da mentoria (botão de suporte e flutuante). */
export function mensagemMentoria(sigla?: string): string {
  const qual = sigla ? `a Mentoria Cerrado ${sigla}` : "a Mentoria Cerrado";
  return `Olá! Vim pelo site do Cerrado Concursos e gostaria de mais informações sobre ${qual}.`;
}

/** Link do WhatsApp com a mensagem já preenchida. */
export function whatsappHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
