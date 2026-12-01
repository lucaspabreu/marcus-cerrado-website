import { AlertTriangle, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { mensagemMentoria, whatsappHref, WHATSAPP_NUMBER } from "@/lib/whatsapp";

const telefone = WHATSAPP_NUMBER.replace(/^55(\d{2})(\d{5})(\d{4})$/, "+55 $1 $2-$3");

const passos = [
  { titulo: "Confirmada a compra", texto: "Você recebe um e-mail para definir a sua senha." },
  { titulo: "Com a senha criada", texto: "Entre em app.cerradoconcursos.com.br." },
];

// Depois da compra + suporte no WhatsApp (com o aviso de golpe da live).
export function MentoriaSuporte({ sigla }: { sigla: string }) {
  return (
    <section id="suporte" className="border-t border-[var(--line)] py-16 sm:py-20 md:py-24">
      <Container size="wide">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl bg-[var(--bg-elevated)] p-6 ring-1 ring-[var(--line)] sm:p-8">
            <span className="eyebrow">Depois da compra</span>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-[var(--ink)] sm:text-3xl">
              Como acessar a plataforma
            </h2>
            <ol className="mt-7 space-y-5">
              {passos.map((p, i) => (
                <li key={p.titulo} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-display text-base text-[var(--paper)]">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-sm text-[var(--neutral)]">{p.titulo}</span>
                    <span className="mt-0.5 block font-display text-lg tracking-tight text-[var(--ink)] sm:text-xl">
                      {p.texto}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-7 text-sm leading-relaxed text-[var(--neutral)]">
              Se o link não funcionar, cadastre-se no app com o mesmo e-mail da compra ou redefina
              a senha.
            </p>
          </div>

          <div className="flex flex-col rounded-2xl bg-[var(--bg-elevated)] p-6 ring-1 ring-[var(--line)] sm:p-8">
            <span className="eyebrow">Suporte</span>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-[var(--ink)] sm:text-3xl">
              Dúvida antes de entrar?
            </h2>
            <p className="mt-3 text-base text-[var(--neutral)]">
              Fale com a gente no WhatsApp. A mensagem já vai pronta.
            </p>
            <a
              href={whatsappHref(mensagemMentoria(sigla))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 text-base font-medium text-[#0B2915] transition-colors hover:bg-[#1ebe5a] sm:w-fit"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2} />
              {telefone}
            </a>
            <p className="mt-auto flex items-start gap-2.5 pt-7 text-sm leading-relaxed text-[#E07A5F]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
              <span>
                Cuidado com golpes. Não temos outro número: só esse ou o Instagram
                @marcusconcursos.
              </span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
