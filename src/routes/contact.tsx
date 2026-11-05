import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/Blocks";
import { ConsultForm } from "@/components/site/ConsultForm";
import { COMPANY } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us | Tommy Zai Permit Solutions" },
    { name: "description", content: "Email Tommy Zai Permit Solutions or visit us at 1640 Texas 121 Business, Lewisville, TX 75067." },
    { property: "og:title", content: "Contact Tommy Zai Permit Solutions" },
    { property: "og:description", content: "Get in touch about your engineering or permit project." },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your project." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[360px_1fr] lg:px-8">
        <aside className="space-y-6">
          <a href={`mailto:${COMPANY.email}`} className="block bg-primary p-8 text-on-navy transition hover:shadow-gold">
            <Mail className="h-7 w-7 text-gold" /><p className="eyebrow mt-4">Email</p><p className="mt-1 break-all">{COMPANY.email}</p>
          </a>
          <div className="border border-border bg-card p-8">
            <MapPin className="h-7 w-7 text-gold" /><p className="eyebrow mt-4">Office</p>
            <p className="mt-1">{COMPANY.address1}<br />{COMPANY.address2}<br />{COMPANY.country}</p>
          </div>
          <iframe title="Office location map" className="h-64 w-full border border-border" loading="lazy" src="https://www.google.com/maps?q=1640+Texas+121+Business,+Lewisville,+TX+75067&output=embed" />
        </aside>
        <div className="bg-card p-8 shadow-elegant md:p-12">
          <h2 className="text-3xl font-bold text-primary">Send us a message</h2>
          <div className="mb-8 mt-4 h-0.5 w-16 bg-gradient-gold" />
          <ConsultForm compact />
        </div>
      </section>
    </>
  ),
});
