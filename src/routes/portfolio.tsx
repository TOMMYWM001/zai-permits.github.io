import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import heroImg from "@/assets/hero-building.jpg";
import stix from "@/assets/pf-stix-1.jpg.asset.json";
import frisco from "@/assets/pf-frisco-1.jpg.asset.json";
import vas from "@/assets/pf-vas-04.jpg.asset.json";
import markup from "@/assets/pf-vasconia-markup.png.asset.json";
import bay from "@/assets/pf-bay-2.jpg.asset.json";
import topo from "@/assets/pf-topo-1.jpg.asset.json";

type Project = { img: string; cat: string; title: string; location: string; text: string };

const projects: Project[] = [
  { img: stix.url, cat: "Commercial Architecture", title: "Office Warehouse & Restaurant — Permit Drawings", location: "McKinney, Texas", text: "Architectural permit set including cover sheet, building code analysis, site plan, floor plans and details." },
  { img: frisco.url, cat: "Concept Design Package", title: "The Stix Icehouse — Preliminary Plans", location: "Frisco, Texas", text: "Preliminary conceptual site and building layout package for a restaurant on Grand Avenue." },
  { img: vas.url, cat: "Residential Permit Set", title: "Two-Story Residence — Permit Set", location: "Tampa, Florida", text: "Sealed residential set: foundation, wall layout, floor plans, elevations, electrical, truss and structural sheets." },
  { img: markup.url, cat: "Plan Review & Corrections", title: "Residence — Plan Review Markup", location: "Tampa, Florida", text: "Redline review of floor plans to coordinate corrections before permit submittal." },
  { img: bay.url, cat: "MEP / Electrical", title: "Freestanding Emergency Department — Electrical ASI", location: "Tampa, Florida", text: "Signed electrical site plan and schedule revisions for a healthcare facility." },
  { img: topo.url, cat: "Civil & Survey", title: "Boundary & Topographic Survey", location: "W Bay View Ave", text: "Boundary, elevation and topographic survey supporting site design and permitting." },
];

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Project Portfolio | Tommy Zai Permit Solutions" },
    { name: "description", content: "Sample drawing sets: commercial architecture, residential permit sets, MEP/electrical, plan review markups and topographic surveys." },
    { property: "og:title", content: "Project Portfolio | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Sample drawing sets: commercial architecture, residential permit sets, MEP/electrical, plan review markups and topographic surveys." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

function Portfolio() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <>
      <PageHero eyebrow="Project Portfolio" title="Drawing sets we've worked on." text="Sample sheets from commercial, residential, MEP and civil projects. Click any sheet to view it larger." image={heroImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm">
              <button type="button" onClick={() => setOpen(p)} className="block aspect-[4/3] w-full overflow-hidden bg-background" aria-label={`View ${p.title}`}>
                <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105" />
              </button>
              <div className="p-6">
                <p className="eyebrow">{p.cat}</p>
                <h3 className="mt-2 font-display text-xl text-foreground">{p.title}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{p.location}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close" className="absolute right-5 top-5 rounded-full bg-background p-2 text-foreground"><X className="h-5 w-5" /></button>
          <img src={open.img} alt={open.title} className="max-h-full max-w-full rounded bg-background object-contain" />
        </div>
      )}
      <CtaBand />
    </>
  );
}
