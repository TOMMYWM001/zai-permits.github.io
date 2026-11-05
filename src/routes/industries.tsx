import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { INDUSTRIES } from "@/lib/site";
import heroImg from "@/assets/hero-building.jpg";
import siteImg from "@/assets/construction-site.jpg";
import resImg from "@/assets/residential.jpg";
import teamImg from "@/assets/team-review.jpg";
import plans from "@/assets/residential-plans.png.asset.json";
import civil from "@/assets/civil-site-plan.png.asset.json";

const imgs = [resImg, heroImg, siteImg, heroImg, heroImg, siteImg, resImg, plans.url, teamImg, siteImg, civil.url];

export const Route = createFileRoute("/industries")({
  head: () => ({ meta: [
    { title: "Industries We Serve | Tommy Zai Permit Solutions" },
    { name: "description", content: "Residential, commercial, multifamily, retail, office, industrial, renovations, tenant improvements and site development." },
    { property: "og:title", content: "Industries We Serve | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Residential, commercial, multifamily, retail, office, industrial, renovations, tenant improvements and site development." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Industries We Serve" title="Supporting projects of every scale." text="From a single-family addition to a multi-building development, our coordination adapts to your project." image={siteImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead eyebrow="Sectors" title="Where we work" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind} className="group relative aspect-[4/3] overflow-hidden bg-navy-deep">
              <img src={imgs[i]} alt={ind} loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
              <p className="absolute bottom-5 left-6 font-display text-2xl text-on-navy">{ind}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  ),
});
