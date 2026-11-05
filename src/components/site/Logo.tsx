import { Link } from "@tanstack/react-router";
import logo from "@/assets/tz-logo.png.asset.json";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Tommy Zai Permit Solutions home">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-card shadow-elegant">
        <img src={logo.url} alt="TZ monogram" width={44} height={44} className="h-11 w-11 object-contain" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-bold tracking-wide ${dark ? "text-on-navy" : "text-primary"}`}>TOMMY ZAI</span>
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.3em] text-gold">Permit Solutions</span>
      </span>
    </Link>
  );
}
