import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { SERVICES } from "@/lib/site";
import heroImg from "@/assets/hero-building.jpg";
import siteImg from "@/assets/construction-site.jpg";
import resImg from "@/assets/residential.jpg";
import teamImg from "@/assets/team-review.jpg";

const images = [resImg, siteImg, siteImg, heroImg, teamImg, teamImg, teamImg, siteImg];

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const i = SERVICES.findIndex((s) => s.slug === params.slug);
    const service = SERVICES[i];
    if (!service) throw notFound();
    return { service, index: i };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? [
    { title: `${loaderData.service.title} | Tommy Zai Permit Solutions` },
    { name: "description", content: loaderData.service.intro },
    { property: "og:title", content: loaderData.service.title },
    { property: "og:description", content: loaderData.service.short },
  ] : [{ title: "Service not found" }, { name: "robots", content: "noindex" }] }),
  component: ServicePage,
});

function ServicePage() {
  const { service: s, index } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Our Services" title={s.title} text={s.intro} image={images[index] ?? heroImg} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_320px] lg:px-8">
        <div>
          <SectionHead eyebrow="What We Cover" title={`${s.title} services`} />
          <div className={`mt-12 grid gap-6 ${s.groups.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {s.groups.map((g) => (
              <div key={g.title} className="border-t-2 border-gold bg-card p-8 shadow-elegant">
                <h3 className="text-xl font-bold text-primary">{g.title}</h3>
                <ul className="mt-5 space-y-3">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {s.note && (
            <p className="mt-10 flex gap-3 border-l-2 border-gold bg-secondary p-5 text-sm"><AlertCircle className="h-5 w-5 shrink-0 text-gold" />{s.note}</p>
          )}
          <p className="mt-6 text-xs text-muted-foreground">Where professional design, signatures or seals are legally required, those services are performed by appropriately licensed professionals in the applicable jurisdiction.</p>
        </div>
        <aside className="space-y-6">
          <div className="bg-primary p-8 text-on-navy">
            <h3 className="text-xl">Discuss your project</h3>
            <p className="mt-2 text-sm text-on-navy-muted">Tell us what you're building and we'll outline next steps.</p>
            <Button asChild variant="gold" className="mt-6 w-full"><Link to="/consultation">Request a Consultation</Link></Button>
          </div>
          <nav className="border border-border bg-card p-6">
            <p className="eyebrow mb-4">All Departments</p>
            {SERVICES.map((o) => (
              <Link key={o.slug} to="/services/$slug" params={{ slug: o.slug }} className="block border-b border-border py-2.5 text-sm last:border-0 hover:text-primary" activeProps={{ className: "font-bold text-primary" }}>{o.title}</Link>
            ))}
          </nav>
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
