import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, FileSearch, FileText, MessageSquare, PhoneCall, Send } from "lucide-react";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { PROCESS } from "@/lib/site";

const icons = [PhoneCall, ClipboardList, FileText, FileSearch, Send, MessageSquare];

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [
    { title: "Our Process | Tommy Zai Permit Solutions" },
    { name: "description", content: "Our six-step process from initial consultation to review comments and resubmission." },
    { property: "og:title", content: "Our Process | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Our six-step process from initial consultation to review comments and resubmission." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Our Process" title="A clear path from consultation to resubmittal." />
      <section className="mx-auto max-w-4xl px-5 py-24 lg:px-8">
        <ol className="relative border-l-2 border-gold/40">
          {PROCESS.map((p, i) => {
            const Icon = icons[i] ?? PhoneCall;
            return (
              <li key={p.title} className="relative mb-14 ml-10 animate-fade-up last:mb-0" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="absolute -left-[3.6rem] grid h-12 w-12 place-items-center rounded-full bg-primary shadow-gold"><Icon className="h-5 w-5 text-gold" /></span>
                <p className="eyebrow">Step 0{i + 1}</p>
                <h2 className="mt-2 text-2xl font-bold text-primary md:text-3xl">{p.title}</h2>
                <p className="mt-3 text-muted-foreground">{p.text}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-16 border-l-2 border-gold bg-secondary p-5 text-sm">Final permit decisions are made by the applicable government authorities. We do not guarantee permit approval.</p>
      </section>
      <CtaBand />
    </>
  ),
});
