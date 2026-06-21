import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCards } from "@/components/service-cards";
import { DishMarquee } from "@/components/dish-marquee";
import { StatsCounter } from "@/components/stats-counter";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Catering, Decoration & Event Planning · Rajput Qila" },
      {
        name: "description",
        content:
          "Full-service event management in Karachi: halal catering, bespoke decoration, kitchen supply, fine dining and end-to-end planning for weddings and corporate events.",
      },
      { property: "og:title", content: "Services · Rajput Qila" },
      {
        property: "og:description",
        content: "Catering, decoration, kitchen supply, fine dining and event management.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="What We Do"
        title="Five disciplines, one royal team."
        body="From the first hand-tied marigold garland to the last clink of cutlery, every service runs through Rajput Qila's in-house teams — never sub-contracted, never compromised."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <ServiceCards />
      </section>

      <DishMarquee />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <StatsCounter />
      </section>

      <CTAStrip />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-maroon/10 bg-cream-2 px-6 pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle_at_1px_1px,_var(--maroon)_1px,_transparent_0)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold">
          {eyebrow}
        </span>
        <h1 className="mt-4 font-display text-5xl text-maroon md:text-7xl">
          <span className="italic">{title}</span>
        </h1>
        {body && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/65 md:text-lg">
            {body}
          </p>
        )}
        <div className="mughal-divider mx-auto mt-10 w-40" />
      </div>
    </section>
  );
}

export function CTAStrip() {
  return (
    <section className="bg-maroon py-20 text-cream">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
        <div>
          <h3 className="font-display text-3xl italic md:text-4xl">Ready to host your event?</h3>
          <p className="mt-2 text-cream/65">Speak to a planner — open 24/7.</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ink hover:bg-cream"
          >
            Reserve <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="tel:+923322422627"
            className="rounded-sm border border-cream/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] hover:border-gold hover:text-gold"
          >
            Call us
          </a>
        </div>
      </div>
    </section>
  );
}