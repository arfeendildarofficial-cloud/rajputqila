import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-maroon/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-display text-2xl font-bold uppercase tracking-tight text-maroon">
            Rajput <span className="text-gold italic font-semibold">Qila</span>
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.32em] text-gold">
            Karachi · Est. 2012
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 transition-colors hover:text-maroon"
              activeProps={{ className: "text-maroon" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <a
          href="tel:+923322422627"
          className="hidden items-center gap-2 rounded-sm bg-maroon px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream shadow-md ring-1 ring-maroon transition-all hover:bg-ink hover:shadow-lg lg:flex"
        >
          <Phone className="size-3.5" />
          +92 332 2422627
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-sm border border-maroon/20 p-2 text-maroon lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-maroon/10 bg-cream lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-3 font-mono text-xs uppercase tracking-[0.22em] text-ink/80 hover:bg-cream-2 hover:text-maroon"
              >
                {n.label}
              </Link>
            ))}
            <a
              href="tel:+923322422627"
              className="mt-2 flex items-center justify-center gap-2 rounded-sm bg-maroon px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream"
            >
              <Phone className="size-4" /> Call +92 332 2422627
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}