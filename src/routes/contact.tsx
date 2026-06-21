import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ReservationForm } from "@/components/reservation-form";
import { PageHero } from "./services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Reservations · Rajput Qila" },
      {
        name: "description",
        content:
          "Reserve your event with Rajput Qila. Two offices in Karachi — Shahrah-e-Faisal and DHA Phase-7. Call +92 332 2422627, open 24/7, or send a reservation request.",
      },
      { property: "og:title", content: "Contact · Rajput Qila" },
      {
        property: "og:description",
        content: "Reserve your wedding, corporate gala or social event with Rajput Qila.",
      },
    ],
  }),
  component: ContactPage,
});

const OFFICES = [
  {
    name: "Shahrah-e-Faisal Office",
    address:
      "Shop, Plot AB-27, Opposite CA Club, Star Gate, Main Shahrah-e-Faisal, Karachi",
  },
  {
    name: "DHA Phase-7 Office",
    address:
      "Shop & 2 Ground Floor, Plot E/II, Jami Commercial, Street 09, DHA Phase-7, Karachi",
  },
];

function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Reservations"
        title="Let's plan your event."
        body="Share a few details and a senior planner will reach out within the day. Or call our direct line — we answer 24 hours."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact details */}
          <aside className="space-y-10 lg:col-span-2">
            <div className="rounded-sm border border-maroon/10 bg-cream-2 p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                Direct Line · 24/7
              </span>
              <a
                href="tel:+923322422627"
                className="mt-3 flex items-center gap-3 font-display text-3xl italic text-maroon hover:text-ink md:text-4xl"
              >
                <Phone className="size-7" /> +92 332 2422627
              </a>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                Email
              </span>
              <a
                href="mailto:Info@rajputqila.com.pk"
                className="flex items-center gap-2 text-ink/80 hover:text-maroon"
              >
                <Mail className="size-4 text-gold" /> Info@rajputqila.com.pk
              </a>
              <a
                href="mailto:Rajputqila@gmail.com"
                className="flex items-center gap-2 text-ink/80 hover:text-maroon"
              >
                <Mail className="size-4 text-gold" /> Rajputqila@gmail.com
              </a>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                Hours
              </span>
              <p className="flex items-center gap-2 text-ink/80">
                <Clock className="size-4 text-gold" /> Open 24 hours · 7 days
              </p>
            </div>

            <div className="space-y-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                Offices
              </span>
              {OFFICES.map((o) => (
                <div key={o.name} className="border-l-2 border-gold/40 pl-4">
                  <h4 className="font-display text-lg text-maroon">{o.name}</h4>
                  <p className="mt-2 flex items-start gap-2 text-sm text-ink/65">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold/70" />
                    {o.address}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-sm border border-maroon/10 bg-cream p-8 shadow-[var(--shadow-card)] md:p-10 lg:col-span-3">
            <h2 className="font-display text-3xl text-maroon">Reservation Request</h2>
            <p className="mt-2 text-sm text-ink/60">
              Fill in the details below — fastest response, every time.
            </p>
            <div className="mughal-divider my-8 w-32" />
            <ReservationForm />
          </div>
        </div>
      </section>
    </div>
  );
}