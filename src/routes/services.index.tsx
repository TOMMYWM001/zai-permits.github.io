import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { SERVICES } from "@/lib/site";
import siteImg from "@/assets/construction-site.jpg";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [
    { title: "Our Services | Tommy Zai Permit Solutions" },
    { name: "description", content: "Architectural, civil, structural, MEP, permit consulting, plan submittal, project management and construction coordination." },
    { property: "og:title", content: "Engineering & Permit Services" },
    { property: "og:description", content: "Every discipline your project needs, coordinated in one place." },
  ] }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Our Services" title="Every discipline, coordinated." text="From the first floor plan to the final resubmittal, our departments work together around your project." image={siteImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group flex gap-6 border border-border bg-card p-8 transition hover:border-gold hover:shadow-elegant">
              <span className="font-display text-4xl text-gold">0{i + 1}</span>
              <div>
                <h2 className="text-2xl font-bold text-primary">{s.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{s.intro}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold">View department <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
