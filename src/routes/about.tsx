import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import teamImg from "@/assets/team-review.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us | Tommy Zai Permit Solutions" },
    { name: "description", content: "Learn how Tommy Zai Permit Solutions coordinates engineering documentation and permit support from Lewisville, Texas." },
    { property: "og:title", content: "About Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Precision, reliability and clear communication from planning to permit." },
  ] }),
  component: About,
});

const values = [
  ["Precision", "Complete, well-organized documentation reduces review cycles."],
  ["Reliability", "We track every deadline, comment and resubmittal."],
  ["Communication", "You always know where your project stands."],
  ["Integrity", "Honest guidance — we never promise outcomes only the city can decide."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Our Company" title="Built on precision, coordination and trust." text="Based in Lewisville, Texas, we support engineering and permit projects across the United States." />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead eyebrow="Our Mission" title="Make the path to permit clear." />
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>Tommy Zai Permit Solutions is an engineering consulting, architectural coordination, construction documentation and building permit support company. We help homeowners, contractors, developers and property managers move projects from idea to approved drawings.</p>
            <p>We bring architectural, civil, structural and MEP coordination together with hands-on permit support — so the people who design, build and approve a project are working from the same organized set of information.</p>
            <p className="border-l-2 border-gold bg-secondary p-4 text-sm">Where professional design, signatures or seals are legally required, those services are performed by appropriately licensed professionals in the applicable jurisdiction. Permit coordination and consulting are distinct from regulated professional engineering and architectural services.</p>
          </div>
          <Button asChild variant="navy" size="lg" className="mt-8"><Link to="/team">Meet the Project Team</Link></Button>
        </div>
        <img src={teamImg} alt="Project team reviewing plans" width={1280} height={896} loading="lazy" className="w-full shadow-elegant" />
      </section>
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHead center eyebrow="Our Values" title="What guides our work" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d]) => (
              <div key={t} className="bg-card p-8 shadow-elegant">
                <CheckCircle2 className="h-8 w-8 text-gold" />
                <h3 className="mt-4 text-xl font-bold text-primary">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
