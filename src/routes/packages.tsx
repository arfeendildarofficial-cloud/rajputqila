import { createFileRoute } from "@tanstack/react-router";
import { TierCards } from "@/components/tier-cards";
import { PageHero, CTAStrip } from "./services";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Decoration Packages — Basic to Diamond · Rajput Qila" },
      {
        name: "description",
        content:
          "Four fully itemized decoration tiers: Basic, Silver, Golden and Diamond. Chairs, lighting, chandeliers, LED, sofa lounges, DJ, walkway design and more.",
      },
      { property: "og:title", content: "Decoration Packages · Rajput Qila" },
      {
        property: "og:description",
        content: "Compare Basic, Silver, Golden and Diamond decoration packages line by line.",
      },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Decoration Packages"
        title="Four tiers. Every line item, in writing."
        body="No hidden surprises — every package below lists exactly what's included. Add-ons are marked separately so you always know what you're paying for."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <TierCards />
      </section>

      <CTAStrip />
    </div>
  );
}