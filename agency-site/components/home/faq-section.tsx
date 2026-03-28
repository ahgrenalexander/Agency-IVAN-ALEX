import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section } from "@/components/site/section";

const faqs = [
  {
    q: "Do you only work with large budgets?",
    a: "No. Fit matters more than spend. On the first call we check whether we can move the needle with your data, creative bandwidth, and margin structure.",
  },
  {
    q: "Do you manage Business Manager and Merchant Center?",
    a: "Yes, with the right permissions. We document what we touch and keep assets in your accounts — you stay the owner.",
  },
  {
    q: "How do you measure success?",
    a: "We align on KPIs with you (ROAS, CPL, contribution margin, pipeline, LTV…) and cross-check platform data with your business reality. Vanity metrics aren’t the headline.",
  },
  {
    q: "Is this media-only or strategy + creative too?",
    a: "Most clients run media, creative, and analytics with us so learning doesn’t get lost between vendors.",
  },
];

export function FaqSection() {
  return (
    <Section id="faq" className="border-t border-border/70 bg-background">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          FAQ
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Common questions
        </h2>
        <p className="mt-3 text-muted-foreground">
          Straight answers before we ever send a proposal.
        </p>
      </div>
      <Accordion className="mx-auto mt-10 max-w-2xl" defaultValue={["faq-0"]}>
        {faqs.map((item, i) => (
          <AccordionItem key={item.q} value={`faq-${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>
              <p>{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
