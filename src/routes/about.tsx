import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ShieldCheck, Award, Heart, Users } from "lucide-react";
import { PageHero, CTAStrip } from "./services";
import { StatsCounter } from "@/components/stats-counter";
import { Testimonials } from "@/components/testimonials";
import { SectionHeading } from "@/components/section-heading";
import aboutBrass from "@/assets/about-brass.jpg";

const VENUES = [
  "DHA Phases", "Malir Cantt", "Gulshan-e-Iqbal", "Civil Aviation Club",
  "Coral Farmhouse", "Sunset Farmhouse", "Karachi Golf Club", "Marina Club",
  "PAF Museum", "Movenpick", "Beach View Park", "Bahria Town",
];

const VALUES = [
  { icon: ShieldCheck, title: "Halal & ISO Certified", body: "Audited kitchens and a documented service standard, every event." },
  { icon: Heart, title: "Family-Owned Since 2012", body: "Two generations of Karachi hosts — hospitality is in our name." },
  { icon: Users, title: "In-House Teams", body: "Decor, kitchen, waiters and logistics — never sub-contracted." },
  { icon: Award, title: "Trusted by Brands", body: "From private weddings to listed-company galas across the city." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Rajput Qila — Karachi's House of Hospitality Since 2012" },
      {
        name: "description",
        content:
          "Twelve years of ceremonial hospitality in Karachi. Halal-certified kitchens, ISO 9001 service, in-house decoration atelier and a planner for every guest count.",
      },
      { property: "og:title", content: "About · Rajput Qila" },
      {
        property: "og:description",
        content: "Karachi's house of ceremonial hospitality since 2012.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="The House"
        title="A decade of royal hospitality."
        body="Rajput Qila began in 2012 with a single proposition — bring the discipline of a five-star kitchen to Karachi's most personal ceremonies. Today we host events for 200 to 2,000 guests across the city."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[5/4] overflow-hidden rounded-sm"
          >
            <img
              src={aboutBrass}
              alt="Engraved brass thaal on maroon velvet"
              loading="lazy"
              width={1400}
              height={1000}
              className="size-full object-cover"
            />
            <div className="absolute -inset-3 -z-10 border border-gold/30" />
          </motion.div>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="From one kitchen to a city's most-booked house."
            />
            <p className="mt-6 text-base leading-relaxed text-ink/70">
              We started Rajput Qila with a borrowed kitchen and a guest list of 80. Twelve years on,
              we have two offices across Karachi, four decoration tiers, and a roster of clients who
              keep coming back for their daughter's mehndi, their son's valima, their company's annual
              gala.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              Every dish that leaves our kitchen is halal-certified. Every event we run follows the
              same ISO 9001 service playbook. And every planner you speak with has hosted at least a
              hundred evenings before yours.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream-2 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What We Stand For" title="The principles behind every event." />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="rounded-sm border border-maroon/10 bg-cream p-6"
              >
                <v.icon className="size-7 text-gold" />
                <h4 className="mt-5 font-display text-xl text-maroon">{v.title}</h4>
                <p className="mt-2 text-sm text-ink/65">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <StatsCounter />
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <SectionHeading
          eyebrow="Venues We Serve"
          title="Across Karachi's most loved gathering places."
        />
        <div className="mt-10 flex flex-wrap gap-2">
          {VENUES.map((v) => (
            <span
              key={v}
              className="rounded-full border border-maroon/15 bg-cream-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/65"
            >
              {v}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-cream-2 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Praise"
            title="What our hosts remember."
            align="center"
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTAStrip />
    </div>
  );
}