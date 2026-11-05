import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { COMPANY } from "@/lib/site";

const sections: [string, string][] = [
  ["Information We Collect", "When you contact us or request a consultation, we collect the information you choose to share, such as your name, company, email, phone number, project details and any documents you send."],
  ["How We Use Information", "We use your information to respond to inquiries, evaluate and coordinate your project, and communicate with you about our services. We do not sell your personal information."],
  ["Sharing", "With your authorization, project information may be shared with licensed professionals, contractors or government agencies as needed to deliver services or submit permit applications."],
  ["Data Security", "We take reasonable measures to protect the information you provide. No method of transmission over the internet is completely secure."],
  ["Your Choices", "You may request access to, correction of, or deletion of your personal information by contacting us."],
  ["Changes", "We may update this policy from time to time. The latest version will always be available on this page."],
];

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | Tommy Zai Permit Solutions" },
    { name: "description", content: "Privacy Policy for the Tommy Zai Permit Solutions website." },
    { property: "og:title", content: "Privacy Policy | Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Privacy Policy for the Tommy Zai Permit Solutions website." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-20 lg:px-8">
        {sections.map(([h, p]) => (
          <div key={h}><h2 className="text-2xl font-bold text-primary">{h}</h2><p className="mt-3 text-muted-foreground">{p}</p></div>
        ))}
        <p className="text-sm text-muted-foreground">Questions? Email <a className="text-primary underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or write to {COMPANY.address1}, {COMPANY.address2}.</p>
      </section>
    </>
  ),
});
