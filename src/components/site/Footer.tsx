import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY, SERVICES } from "@/lib/site";

const lk = "text-sm text-on-navy-muted hover:text-gold transition";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-on-navy">
      <div className="h-1 bg-gradient-gold" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-5">
          <Logo dark />
          <p className="font-display text-lg uppercase tracking-wide">{COMPANY.name}</p>
          <p className="text-sm text-on-navy-muted">{COMPANY.tagline}</p>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Departments</h3>
          <ul className="space-y-2.5">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className={lk}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Company</h3>
          <ul className="space-y-2.5">
            <li><Link to="/about" className={lk}>About Us</Link></li>
            <li><Link to="/team" className={lk}>Our Project Team</Link></li>
            <li><Link to="/project-management" className={lk}>Project Management</Link></li>
            <li><Link to="/industries" className={lk}>Industries We Serve</Link></li>
            <li><Link to="/portfolio" className={lk}>Project Portfolio</Link></li>
            <li><Link to="/testimonials" className={lk}>Testimonials</Link></li>
            <li><Link to="/faq" className={lk}>FAQ</Link></li>
            <li><Link to="/contact" className={lk}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Get in Touch</h3>
          <a href={`mailto:${COMPANY.email}`} className="mb-4 flex items-start gap-3 text-sm hover:text-gold">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {COMPANY.email}
          </a>
          <p className="flex items-start gap-3 text-sm text-on-navy-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>{COMPANY.address1}<br />{COMPANY.address2}<br />{COMPANY.country}</span>
          </p>
        </div>
      </div>
      <div className="border-t border-on-navy/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-on-navy-muted md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
