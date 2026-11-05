import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { ConsultForm } from "@/components/site/ConsultForm";
import teamImg from "@/assets/team-review.jpg";

export const Route = createFileRoute("/consultation")({
  head: () => ({ meta: [
    { title: "Request a Consultation | Tommy Zai Permit Solutions" },
    { name: "description", content: "Tell us about your project and the engineering or permit services you need." },
    { property: "og:title", content: "Request a Consultation" },
    { property: "og:description", content: "Start your project with Tommy Zai Permit Solutions." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Request a Consultation" title="Tell us about your project." text="Share a few details and we'll follow up with next steps." image={teamImg} />
      <section className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
        <div className="border-t-4 border-gold bg-card p-8 shadow-elegant md:p-12"><ConsultForm /></div>
      </section>
    </>
  ),
});
