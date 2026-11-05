import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TestimonialCard } from "@/components/site/Blocks";
import { TESTIMONIALS } from "@/lib/site";

export const Route = createFileRoute("/testimonials")({
  head: () => ({ meta: [
    { title: "Testimonials | Tommy Zai Permit Solutions" },
    { name: "description", content: "What homeowners, contractors and developers say about working with Tommy Zai Permit Solutions." },
    { property: "og:title", content: "Testimonials | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "What homeowners, contractors and developers say about working with Tommy Zai Permit Solutions." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Testimonials" title="What our clients say." text="Feedback from homeowners, contractors and developers we've supported." />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => <TestimonialCard key={t.quote} t={t} />)}
        </div>
      </section>
      <CtaBand />
    </>
  ),
});
