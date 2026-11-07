import { Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/lib/site";
import heroImg from "@/assets/hero-building.jpg";

export function PageHero({ eyebrow, title, text, image = heroImg }: { eyebrow: string; title: string; text?: string; image?: string | undefined }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <img src={image} alt="" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 blueprint-grid" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl animate-fade-up text-4xl font-bold text-on-navy md:text-6xl">{title}</h1>
        <div className="mt-6 h-0.5 w-24 bg-gradient-gold" />
        {text && <p className="mt-6 max-w-2xl animate-fade-up text-lg text-on-navy-muted">{text}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, center }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-primary md:text-5xl">{title}</h2>
      <div className={`mt-5 h-0.5 w-16 bg-gradient-gold ${center ? "mx-auto" : ""}`} />
      {text && <p className="mt-5 text-muted-foreground">{text}</p>}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy">
      <div className="absolute inset-0 blueprint-grid" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="eyebrow">Start Your Project</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold text-on-navy md:text-4xl">Ready to move from planning to permit submittal?</h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button asChild variant="gold" size="lg"><Link to="/consultation">Request a Consultation <ArrowRight /></Link></Button>
          <Button asChild variant="navyOutline" size="lg"><Link to="/contact">Contact Us</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="flex h-full flex-col border border-border bg-card p-8 shadow-elegant">
      <Quote className="h-8 w-8 text-gold" />
      <div className="mt-2 text-gold" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote className="mt-4 flex-1 font-display text-lg italic text-foreground">“{t.quote}”</blockquote>
      <figcaption className="mt-6 border-t border-border pt-4">
        <p className="font-semibold text-primary">{t.name}</p>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.place}</p>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead center eyebrow="Testimonials" title="What Our Clients Say" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t) => <TestimonialCard key={t.quote} t={t} />)}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="navy" size="lg"><Link to="/testimonials">Read More Reviews</Link></Button>
        </div>
      </div>
    </section>
  );
}
