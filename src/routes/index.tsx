import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, ClipboardCheck, Compass, Landmark, Ruler, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, SectionHead, TestimonialsSection } from "@/components/site/Blocks";
import { INDUSTRIES, PROCESS, SERVICES } from "@/lib/site";
import heroImg from "@/assets/hero-building.jpg";
import teamImg from "@/assets/team-review.jpg";
import siteImg from "@/assets/construction-site.jpg";
import resImg from "@/assets/residential.jpg";
import plans from "@/assets/residential-plans.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tommy Zai Permit Solutions | Engineering & Permit Support" },
      { name: "description", content: "Coordinated architectural, civil, structural, MEP and building permit support for homeowners, contractors and developers across the U.S." },
      { property: "og:title", content: "Tommy Zai Permit Solutions" },
      { property: "og:description", content: "Your partner from project planning to permit approval." },
    ],
  }),
  component: Home,
});

const icons = [Compass, Landmark, Building2, Zap, ClipboardCheck, Ruler];

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep">
        <img src={heroImg} alt="Modern commercial building at dusk" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8 lg:py-44">
          <p className="eyebrow animate-fade-up">Engineering Consulting · Permit Support · Lewisville, TX</p>
          <h1 className="mt-6 max-w-4xl animate-fade-up text-5xl font-bold leading-[1.05] text-on-navy md:text-7xl">
            Engineering. Construction. <span className="text-gradient-gold">Permit Solutions.</span>
          </h1>
          <p className="mt-6 animate-fade-up font-display text-2xl italic text-on-navy">Your Partner From Project Planning to Permit Approval.</p>
          <p className="mt-6 max-w-2xl animate-fade-up text-on-navy-muted">
            Tommy Zai Permit Solutions provides coordinated architectural, civil, structural, MEP, and permit-support services for homeowners, contractors, developers, property managers, and construction professionals.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="gold" size="lg"><Link to="/consultation">Request a Consultation <ArrowRight /></Link></Button>
            <Button asChild variant="navyOutline" size="lg"><Link to="/services">Explore Our Services</Link></Button>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-card py-5">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...INDUSTRIES, ...INDUSTRIES].map((i, k) => (
            <span key={k} className="flex items-center gap-12 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">{i}<span className="text-gold">◆</span></span>
          ))}
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <img src={teamImg} alt="Engineers reviewing blueprints" width={1280} height={896} loading="lazy" className="w-full shadow-elegant" />
          <div className="absolute -bottom-8 -right-4 hidden w-56 bg-primary p-6 text-on-navy shadow-elegant md:block">
            <p className="font-display text-4xl text-gold">6</p>
            <p className="text-xs uppercase tracking-widest">Coordinated disciplines under one roof</p>
          </div>
        </div>
        <div>
          <SectionHead eyebrow="Who We Are" title="One partner for drawings, coordination and permits." text="Projects stall when architects, engineers, contractors and city reviewers aren't talking to each other. We sit in the middle — organizing documentation, coordinating disciplines and guiding submittals through review." />
          <Button asChild variant="navy" size="lg" className="mt-8"><Link to="/about">About Our Company</Link></Button>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHead center eyebrow="Our Services" title="Engineering Departments" />
          <div className="mt-14 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s, i) => {
              const Icon = icons[i] ?? Compass;
              return (
                <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group bg-card p-10 transition hover:bg-primary">
                  <Icon className="h-10 w-10 text-gold" />
                  <h3 className="mt-6 text-2xl font-bold text-primary group-hover:text-on-navy">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground group-hover:text-on-navy-muted">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-navy-deep py-24">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow">Our Process</p>
          <h2 className="mt-3 text-3xl font-bold text-on-navy md:text-5xl">Six steps from first call to resubmittal.</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <div key={p.title} className="border-t border-gold/50 pt-6">
                <p className="font-display text-5xl text-gradient-gold">0{i + 1}</p>
                <h3 className="mt-3 text-xl text-on-navy">{p.title}</h3>
                <p className="mt-2 text-sm text-on-navy-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Portfolio" title="Representative Project Types" />
          <Button asChild variant="navy" size="lg"><Link to="/portfolio">View Portfolio</Link></Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[[resImg, "Residential Properties"], [plans.url, "Architectural Drawings"], [siteImg, "Commercial Construction"]].map(([src, l]) => (
            <div key={l} className="group relative aspect-[4/5] overflow-hidden bg-card">
              <img src={src} alt={l} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 to-transparent" />
              <p className="absolute bottom-6 left-6 font-display text-2xl text-on-navy">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <TestimonialsSection />
      <CtaBand />
    </>
  );
}
