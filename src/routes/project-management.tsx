import { createFileRoute, Link } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { ROLES } from "@/lib/site";
import siteImg from "@/assets/construction-site.jpg";

export const Route = createFileRoute("/project-management")({
  head: () => ({ meta: [
    { title: "Project Management & Construction | Tommy Zai Permit Solutions" },
    { name: "description", content: "Understand the professionals involved in a construction project and how we coordinate them." },
    { property: "og:title", content: "Project Management & Construction | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Understand the professionals involved in a construction project and how we coordinate them." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Project Management & Construction" title="Every role, working from the same plan." text="Successful projects depend on many professionals. Here's who is typically involved — and how coordination keeps them aligned." image={siteImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead eyebrow="Project Roles" title="Who's involved in a project" text="These are common project roles. Listing them does not imply that every professional is an employee of Tommy Zai Permit Solutions." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((r) => (
            <div key={r.title} className="border border-border bg-card p-8 transition hover:border-gold hover:shadow-elegant">
              <Users className="h-7 w-7 text-gold" />
              <h3 className="mt-4 text-xl font-bold text-primary">{r.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">{r.items.map((i) => <li key={i}>— {i}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button asChild variant="navy" size="lg"><Link to="/services/$slug" params={{ slug: "project-management" }}>Project Management Services</Link></Button>
          <Button asChild variant="outline" size="lg"><Link to="/services/$slug" params={{ slug: "construction-coordination" }}>Construction Coordination</Link></Button>
        </div>
      </section>
      <CtaBand />
    </>
  ),
});
