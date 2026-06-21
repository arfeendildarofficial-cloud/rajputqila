import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { DishMarquee } from "@/components/dish-marquee";
import { ServiceCards } from "@/components/service-cards";
import { TierCards } from "@/components/tier-cards";
import { GalleryGrid } from "@/components/gallery-grid";
import { Testimonials } from "@/components/testimonials";
import { StatsCounter } from "@/components/stats-counter";
import { SectionHeading } from "@/components/section-heading";
import { ReservationForm } from "@/components/reservation-form";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rajput Qila — Karachi's Royal Event Management & Catering" },
      {
        name: "description",
        content:
          "Karachi's premier event management company. Royal weddings, corporate galas, halal-certified catering, four-tier decoration packages. Call +92 332 2422627.",
      },
      { property: "og:title", content: "Rajput Qila — Karachi's Royal Event Management" },
      {
        property: "og:description",
        content:
          "Royal weddings, corporate galas and ceremonial catering in Karachi. Halal & ISO certified.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-cream">
      <Hero />

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading
          eyebrow="Our Craft"
          title="A complete house of ceremonial hospitality."
          subtitle="Five disciplines, one orchestrated team — built over a decade of Karachi's grandest events."
        />
        <div className="mt-14">
          <ServiceCards />
        </div>
      </section>

      {/* Marquee */}
      <DishMarquee />

      {/* Tiers */}
      <section className="relative bg-cream-2 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Decoration Packages"
              title="Choose the tier worthy of your day."
              subtitle="Every package is fully itemized. No surprises — just clarity, before the candles are lit."
            />
            <Link
              to="/packages"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-maroon hover:text-gold"
            >
              See full comparison
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14">
            <TierCards compact />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <StatsCounter />
      </section>

      {/* Gallery teaser */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Moments"
            title="Twelve years of unforgettable evenings."
          />
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-maroon hover:text-gold"
          >
            View full gallery
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14">
          <GalleryGrid />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream-2 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Praise"
            title="What our hosts and guests remember."
            align="center"
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Closing reservation strip */}
      <section className="relative overflow-hidden bg-maroon py-24 text-cream">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_1px_1px,_var(--gold)_1px,_transparent_0)] [background-size:20px_20px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Reserve Your Date"
              title="Let's plan something unforgettable."
              subtitle="Share a few details. A senior planner will call you back within the day — earlier if your event is near."
              invert
            />
            <div className="mt-10 space-y-4 font-mono text-[11px] uppercase tracking-[0.25em] text-cream/65">
              <p>Open · 24 / 7</p>
              <p>Halal Certified · ISO 9001:2015</p>
              <p>Two offices across Karachi</p>
            </div>
          </div>
          <div className="rounded-sm border border-cream/10 bg-cream p-8 text-ink shadow-2xl md:p-10">
            <ReservationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
