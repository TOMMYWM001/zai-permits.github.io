import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { COMPANY } from "@/lib/site";

const sections: [string, string][] = [
  ["Use of This Website", "This website provides general information about our services. Content is not professional engineering, architectural or legal advice for any specific project."],
  ["Nature of Services", "Tommy Zai Permit Solutions provides engineering coordination, documentation and permit consulting services. Where professional design, signatures or seals are legally required, those services are performed by appropriately licensed professionals in the applicable jurisdiction."],
  ["No Guarantee of Approval", "Final permit decisions are made by the applicable government authorities. We do not guarantee permit approval, review timelines or outcomes."],
  ["Client Responsibilities", "Clients are responsible for providing accurate property information and for authorizing any submissions made on their behalf."],
  ["Intellectual Property", "Website content, branding and the TZ monogram are the property of Tommy Zai Permit Solutions and may not be used without permission."],
  ["Limitation of Liability", "To the extent permitted by law, we are not liable for indirect or consequential damages arising from use of this website."],
];

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms and Conditions | Tommy Zai Permit Solutions" },
    { name: "description", content: "Terms and Conditions for the Tommy Zai Permit Solutions website." },
    { property: "og:title", content: "Terms and Conditions | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Terms and Conditions for the Tommy Zai Permit Solutions website." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" />
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-20 lg:px-8">
        {sections.map(([h, p]) => (
          <div key={h}><h2 className="text-2xl font-bold text-primary">{h}</h2><p className="mt-3 text-muted-foreground">{p}</p></div>
        ))}
        <p className="text-sm text-muted-foreground">Questions? Email <a className="text-primary underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or write to {COMPANY.address1}, {COMPANY.address2}.</p>
      </section>
    </>
  ),
});
