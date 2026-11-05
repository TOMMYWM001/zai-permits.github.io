import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Building, ClipboardCheck, Compass, HardHat, Landmark, Ruler, Zap } from "lucide-react";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import teamImg from "@/assets/team-review.jpg";

const team = [
  { icon: Briefcase, title: "Project Management", text: "Schedules, milestones and a single point of contact for every client." },
  { icon: ClipboardCheck, title: "Permit Coordination", text: "Checklists, portal submittals, reviewer comments and status tracking." },
  { icon: Compass, title: "Architectural Coordination", text: "Floor plans, elevations, sections and construction drawing sets." },
  { icon: Landmark, title: "Civil Coordination", text: "Site plans, grading, drainage and utility documentation." },
  { icon: Building, title: "Structural Coordination", text: "Foundation, framing and structural drawing support." },
  { icon: Zap, title: "MEP Coordination", text: "Mechanical, electrical and plumbing documentation." },
  { icon: HardHat, title: "Construction Coordination", text: "Connecting approved drawings with contractors and the job site." },
  { icon: Ruler, title: "Document Control", text: "Organized drawing sets, revisions and submittal records." },
];

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "Our Project Team | Tommy Zai Permit Solutions" },
    { name: "description", content: "Meet the coordinated project team behind Tommy Zai Permit Solutions — project management, permit coordination and engineering disciplines." },
    { property: "og:title", content: "Our Project Team | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Meet the coordinated project team behind Tommy Zai Permit Solutions — project management, permit coordination and engineering disciplines." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Our Project Team" title="The people behind your project." text="A coordinated team covering project management, permitting and every engineering discipline." image={teamImg} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead center eyebrow="Our Team" title="Expertise across every discipline" text="Each project is staffed with the right mix of coordinators and specialists for its scope." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group bg-card p-8 text-center shadow-elegant transition hover:-translate-y-1">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-navy ring-4 ring-gold/40 transition group-hover:ring-gold">
                <Icon className="h-10 w-10 text-gold" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-14 max-w-3xl text-center text-xs text-muted-foreground">Where professional design, signatures or seals are legally required, that work is performed by appropriately licensed professionals in the applicable jurisdiction, who may be independent partners rather than employees.</p>
      </section>
      <CtaBand />
    </>
  ),
});
