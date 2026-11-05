import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { FAQS } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "Frequently Asked Questions | Tommy Zai Permit Solutions" },
    { name: "description", content: "Answers about permits, licensing, service areas and how to start a project with Tommy Zai Permit Solutions." },
    { property: "og:title", content: "Frequently Asked Questions | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Answers about permits, licensing, service areas and how to start a project with Tommy Zai Permit Solutions." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Resources" title="Frequently asked questions." />
      <section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
        <Accordion type="single" collapsible className="space-y-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={String(i)} className="border border-border bg-card px-6">
              <AccordionTrigger className="font-display text-lg text-primary hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <CtaBand />
    </>
  ),
});
