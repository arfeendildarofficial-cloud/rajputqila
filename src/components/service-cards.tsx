import { motion } from "motion/react";
import { ChefHat, Flower2, Sparkles, Utensils, Truck } from "lucide-react";

const SERVICES = [
  {
    icon: ChefHat,
    n: "01",
    title: "Exquisite Catering",
    body: "Halal kitchens preparing authentic Mughlai, Continental and Pan-Asian menus for weddings, valima, and corporate galas.",
  },
  {
    icon: Flower2,
    n: "02",
    title: "Bespoke Decoration",
    body: "From hand-tied marigold garlands to crystal chandeliers and stage architecture — every theme is custom-built in-house.",
  },
  {
    icon: Sparkles,
    n: "03",
    title: "Event Management",
    body: "End-to-end logistics: venue coordination, staff, transportation, sound, lighting, and a dedicated planner for your day.",
  },
  {
    icon: Utensils,
    n: "04",
    title: "Fine Dining Service",
    body: "White-glove service with curated tasting menus, fancy crockery, and silver-service trained waiters.",
  },
  {
    icon: Truck,
    n: "05",
    title: "Kitchen Supply",
    body: "Custom orders, dietary requests and full kitchen setup at venues across DHA, Malir, Gulshan and beyond.",
  },
];

export function ServiceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <motion.div
          key={s.n}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: i * 0.08 }}
          className="group relative flex flex-col overflow-hidden rounded-sm border border-maroon/10 bg-cream-2 p-8 transition-all hover:border-gold/50 hover:shadow-[var(--shadow-card)]"
        >
          <div className="absolute right-0 top-0 font-display text-[120px] italic leading-none text-maroon/[0.04] transition-all duration-500 group-hover:text-maroon/[0.08]">
            {s.n}
          </div>
          <div className="relative">
            <div className="mb-8 grid size-14 place-items-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:rotate-12 group-hover:bg-gold/10">
              <s.icon className="size-6" />
            </div>
            <h3 className="font-display text-2xl text-maroon">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.body}</p>
            <div className="mt-8 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}