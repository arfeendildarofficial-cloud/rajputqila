import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-maroon-deep text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,_var(--gold)_1px,_transparent_0)] [background-size:24px_24px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="font-display text-3xl font-bold uppercase tracking-tight">
              Rajput <span className="text-gold italic font-semibold">Qila</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Karachi's house of ceremonial hospitality since 2012. Halal-certified kitchens,
              ISO-certified service.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid size-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
              Shahrah-e-Faisal Office
            </h4>
            <p className="flex items-start gap-2 text-sm leading-relaxed text-cream/70">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold/70" />
              Shop, Plot AB-27, Opposite CA Club, Star Gate, Main Shahrah-e-Faisal, Karachi
            </p>
          </div>

          <div>
            <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
              DHA Phase-7 Office
            </h4>
            <p className="flex items-start gap-2 text-sm leading-relaxed text-cream/70">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold/70" />
              Shop &amp; 2 Ground Floor, Plot E/II, Jami Commercial, Street 09, DHA Phase-7, Karachi
            </p>
          </div>

          <div>
            <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
              Direct Line · 24/7
            </h4>
            <a
              href="tel:+923322422627"
              className="flex items-center gap-2 font-display text-2xl italic text-cream hover:text-gold"
            >
              <Phone className="size-5" /> +92 332 2422627
            </a>
            <a
              href="mailto:Info@rajputqila.com.pk"
              className="mt-3 flex items-center gap-2 text-sm text-cream/70 hover:text-gold"
            >
              <Mail className="size-4" /> Info@rajputqila.com.pk
            </a>
            <a
              href="mailto:Rajputqila@gmail.com"
              className="mt-1.5 flex items-center gap-2 text-sm text-cream/70 hover:text-gold"
            >
              <Mail className="size-4" /> Rajputqila@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40">
            © {new Date().getFullYear()} Rajput Qila · Halal &amp; ISO Certified
          </p>
          <div className="flex gap-6 font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40">
            <Link to="/services" className="hover:text-gold">Services</Link>
            <Link to="/packages" className="hover:text-gold">Packages</Link>
            <Link to="/contact" className="hover:text-gold">Reservations</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}