import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/site";

const RESOURCES = [
  { to: "/portfolio", label: "Project Portfolio" },
  { to: "/team", label: "Our Project Team" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
] as const;

function Dropdown({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 py-6 text-sm font-semibold text-foreground/80 hover:text-primary">
        {label} <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 translate-y-2 border-t-2 border-gold bg-card p-2 opacity-0 shadow-elegant transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {children}
      </div>
    </div>
  );
}

const itemCls = "block rounded-sm px-4 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-primary";
const navCls = "text-sm font-semibold text-foreground/80 hover:text-primary";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <div className="py-3"><Logo /></div>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          <Link to="/" className={navCls} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>Home</Link>
          <Link to="/about" className={navCls} activeProps={{ className: "text-primary" }}>About</Link>
          <Dropdown label="Services">
            <Link to="/services" className={`${itemCls} font-semibold`}>All Services</Link>
            {SERVICES.map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className={itemCls}>{s.title}</Link>
            ))}
          </Dropdown>
          <Link to="/industries" className={navCls} activeProps={{ className: "text-primary" }}>Industries</Link>
          <Link to="/project-management" className={navCls} activeProps={{ className: "text-primary" }}>Project Management</Link>
          <Link to="/process" className={navCls} activeProps={{ className: "text-primary" }}>Our Process</Link>
          <Dropdown label="Resources">
            {RESOURCES.map((r) => <Link key={r.to} to={r.to} className={itemCls}>{r.label}</Link>)}
          </Dropdown>
          <Link to="/contact" className={navCls} activeProps={{ className: "text-primary" }}>Contact</Link>
        </nav>
        <div className="hidden xl:block">
          <Button asChild variant="gold" size="lg"><Link to="/consultation">Request a Consultation</Link></Button>
        </div>
        <button className="p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-border bg-card px-5 pb-6 xl:hidden" onClick={() => setOpen(false)}>
          {[
            ["/", "Home"], ["/about", "About"], ["/services", "All Services"],
          ].map(([to, l]) => <Link key={to} to={to as "/"} className={itemCls}>{l}</Link>)}
          <div className="ml-4 border-l border-border">
            {SERVICES.map((s) => <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className={itemCls}>{s.title}</Link>)}
          </div>
          <Link to="/industries" className={itemCls}>Industries</Link>
          <Link to="/project-management" className={itemCls}>Project Management</Link>
          <Link to="/process" className={itemCls}>Our Process</Link>
          {RESOURCES.map((r) => <Link key={r.to} to={r.to} className={itemCls}>{r.label}</Link>)}
          <Link to="/contact" className={itemCls}>Contact</Link>
          <Button asChild variant="gold" size="lg" className="mt-4 w-full"><Link to="/consultation">Request a Consultation</Link></Button>
        </nav>
      )}
    </header>
  );
}
