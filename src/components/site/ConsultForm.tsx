import { useState } from "react";
import { z } from "zod";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY, PROFESSIONAL_ROLES, SERVICES } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  role: z.string().min(1, "Please select your role"),
  location: z.string().trim().min(2, "Please enter the project location").max(150),
  type: z.string().min(1, "Please select a project type"),
  services: z.array(z.string()).min(1, "Select at least one service"),
  description: z.string().trim().min(10, "Please describe your project").max(2000),
  stage: z.string().optional(),
  timeline: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to be contacted" }) }),
});

const field = "w-full border border-input bg-card px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold";
const label = "mb-1.5 block text-xs font-bold uppercase tracking-widest text-primary";

export function ConsultForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [services, setServices] = useState<string[]>([]);
  const [files, setFiles] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const parsed = schema.safeParse({ ...data, services: compact ? ["General inquiry"] : services, consent: fd.get("consent") === "on", type: data["type"] ?? "General", role: data["role"] ?? "Other", location: data["location"] ?? "N/A" });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = parsed.data;
    const body = [
      `Name: ${d.name}`, `Company: ${d.company || "-"}`, `Email: ${d.email}`, `Phone: ${d.phone || "-"}`,
      `Role: ${d.role}`, `Project location: ${d.location}`, `Project type: ${d.type}`,
      `Services: ${d.services.join(", ")}`, `Project stage: ${d.stage || "-"}`, `Timeline: ${d.timeline || "-"}`,
      files.length ? `Documents to attach: ${files.join(", ")}` : "", "", d.description,
    ].join("\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Consultation request – ${d.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-2">
      <div><label className={label} htmlFor="name">Full Name *</label><input id="name" name="name" className={field} /><Err k="name" /></div>
      <div><label className={label} htmlFor="company">Company Name</label><input id="company" name="company" className={field} /></div>
      <div><label className={label} htmlFor="email">Email Address *</label><input id="email" name="email" type="email" className={field} /><Err k="email" /></div>
      <div><label className={label} htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" className={field} /></div>
      {!compact && (
        <>
          <div><label className={label} htmlFor="role">Your Professional Role *</label>
            <select id="role" name="role" className={field} defaultValue=""><option value="" disabled>Select…</option>{PROFESSIONAL_ROLES.map((r) => <option key={r}>{r}</option>)}</select><Err k="role" /></div>
          <div><label className={label} htmlFor="location">Project Location *</label><input id="location" name="location" placeholder="City, State" className={field} /><Err k="location" /></div>
          <div><label className={label} htmlFor="type">Project Type *</label>
            <select id="type" name="type" className={field} defaultValue=""><option value="" disabled>Select…</option>{["Residential", "Commercial", "Multifamily", "Industrial", "Renovation / Addition", "Tenant Improvement", "Site Development", "Other"].map((r) => <option key={r}>{r}</option>)}</select><Err k="type" /></div>
          <div><label className={label} htmlFor="stage">Project Stage</label>
            <select id="stage" name="stage" className={field} defaultValue=""><option value="">Select…</option>{["Idea / Planning", "Design in progress", "Drawings complete", "Submitted – awaiting review", "Corrections received", "Under construction"].map((r) => <option key={r}>{r}</option>)}</select></div>
          <fieldset className="md:col-span-2"><legend className={label}>Engineering Service Required *</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <label key={s.slug} className="flex cursor-pointer items-center gap-3 border border-input bg-card px-4 py-2.5 text-sm has-[:checked]:border-gold has-[:checked]:bg-secondary">
                  <input type="checkbox" className="accent-[var(--gold)]" checked={services.includes(s.title)} onChange={(e) => setServices(e.target.checked ? [...services, s.title] : services.filter((x) => x !== s.title))} />{s.title}
                </label>
              ))}
            </div><Err k="services" /></fieldset>
          <div><label className={label} htmlFor="timeline">Expected Timeline</label>
            <select id="timeline" name="timeline" className={field} defaultValue=""><option value="">Select…</option>{["As soon as possible", "1–3 months", "3–6 months", "6+ months", "Not sure yet"].map((r) => <option key={r}>{r}</option>)}</select></div>
          <div><label className={label} htmlFor="files">Project Drawings or Documents</label>
            <input id="files" type="file" multiple className={`${field} file:mr-3 file:border-0 file:bg-primary file:px-3 file:py-1 file:text-primary-foreground`} onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
            <p className="mt-1 text-xs text-muted-foreground">Please attach these files to the email that opens after you submit.</p></div>
        </>
      )}
      <div className="md:col-span-2"><label className={label} htmlFor="description">Project Description *</label><textarea id="description" name="description" rows={5} className={field} /><Err k="description" /></div>
      <label className="flex items-start gap-3 text-sm md:col-span-2"><input type="checkbox" name="consent" className="mt-1 accent-[var(--gold)]" />I agree to be contacted by Tommy Zai Permit Solutions about my inquiry.</label>
      <div className="md:col-span-2 -mt-3"><Err k="consent" /></div>
      <div className="md:col-span-2">
        <Button type="submit" variant="gold" size="lg"><Mail /> {compact ? "Send Message" : "Submit Consultation Request"}</Button>
        <p className="mt-3 text-xs text-muted-foreground">Submitting opens your email app with your details filled in, addressed to {COMPANY.email}. Your request is sent once you press send there.</p>
        {sent && <p role="status" className="mt-3 border-l-2 border-gold bg-secondary p-3 text-sm">Your email app should now be open. If it didn't open, email us directly at <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>}
      </div>
    </form>
  );
}
