import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import heroImg from "@/assets/hero-building.jpg";
import siteImg from "@/assets/construction-site.jpg";
import resImg from "@/assets/residential.jpg";
import teamImg from "@/assets/team-review.jpg";
import plans from "@/assets/residential-plans.png.asset.json";
import civil from "@/assets/civil-site-plan.png.asset.json";

const items = [
  { img: resImg, cat: "Residential Properties", span: "lg:col-span-2" },
  { img: heroImg, cat: "Commercial Buildings", span: "" },
  { img: plans.url, cat: "Architectural Drawings", span: "" },
  { img: civil.url, cat: "Civil Site Plans", span: "lg:col-span-2" },
  { img: siteImg, cat: "Structural Plans", span: "" },
  { img: teamImg, cat: "MEP Drawings", span: "" },
  { img: plans.url, cat: "Construction Documentation", span: "" },
];

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Project Portfolio | Tommy Zai Permit Solutions" },
    { name: "description", content: "Representative project categories: residential, commercial, architectural, structural, civil, MEP and construction documentation." },
    { property: "og:title", content: "Project Portfolio | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Representative project categories: residential, commercial, architectural, structural, civil, MEP and construction documentation." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Project Portfolio" title="Representative project categories." text="A look at the types of work we coordinate. Images are illustrative and not presented as specific completed client projects." image={heroImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid auto-rows-[320px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <figure key={i} className={`group relative overflow-hidden bg-card shadow-elegant ${it.span}`}>
              <img src={it.img} alt={it.cat} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-5 left-6"><p className="eyebrow">Category</p><p className="font-display text-2xl text-on-navy">{it.cat}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  ),
});
