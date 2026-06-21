import { createFileRoute } from "@tanstack/react-router";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero, CTAStrip } from "./services";
import gWedding from "@/assets/gallery-wedding.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Weddings, Valima, Mehndi & Corporate · Rajput Qila" },
      {
        name: "description",
        content:
          "Moments from twelve years of Karachi's grandest weddings, valima receptions, mehndi nights, bridal showers, birthdays and corporate galas.",
      },
      { property: "og:title", content: "Gallery · Rajput Qila" },
      {
        property: "og:description",
        content: "Selected events from across Karachi's most beloved venues.",
      },
      { property: "og:image", content: gWedding },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div>
      <PageHero
        eyebrow="The Gallery"
        title="Moments worth remembering."
        body="Real evenings, real florals, real biryani. A glimpse of the events Rajput Qila has hosted across Karachi's finest venues."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <GalleryGrid />
      </section>

      <CTAStrip />
    </div>
  );
}