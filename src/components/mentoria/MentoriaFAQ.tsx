import { ArrowUp } from "lucide-react";
import { Section } from "@/components/ui/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { faqMentoria } from "@/data/mentoria";

export function MentoriaFAQ() {
  return (
    <Section id="faq" eyebrow="Dúvidas comuns" title="Antes de decidir." containerSize="narrow">
      <Accordion type="single" collapsible className="border-t border-[var(--line)]">
        {faqMentoria.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.pergunta}</AccordionTrigger>
            <AccordionContent>
              <p className="text-base leading-relaxed sm:text-lg">{item.resposta}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <a
        href="#investimento"
        className="group mt-12 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent-soft)] sm:text-base"
      >
        Escolher meu plano
        <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" strokeWidth={2} />
      </a>
    </Section>
  );
}
