import { motion } from "motion/react";
import { useState } from "react";
import gWedding from "@/assets/gallery-wedding.jpg";
import gValima from "@/assets/gallery-valima.jpg";
import gMehndi from "@/assets/gallery-mehndi.jpg";
import gBirthday from "@/assets/gallery-birthday.jpg";
import gBridal from "@/assets/gallery-bridal.jpg";
import gCorporate from "@/assets/gallery-corporate.jpg";

type Cat = "All" | "Weddings" | "Valima" | "Mehndi" | "Birthdays" | "Bridal" | "Corporate";

const ITEMS: { img: string; cat: Exclude<Cat, "All">; title: string; tall?: boolean }[] = [
  { img: gWedding, cat: "Weddings", title: "Royal Stage · DHA", tall: true },
  { img: gValima, cat: "Valima", title: "White Orchid Arch" },
  { img: gMehndi, cat: "Mehndi", title: "Marigold Courtyard" },
  { img: gCorporate, cat: "Corporate", title: "Annual Gala · CA Club", tall: true },
  { img: gBirthday, cat: "Birthdays", title: "Rose Gold Soirée" },
  { img: gBridal, cat: "Bridal", title: "Pastel Bridal Shower" },
  { img: gWedding, cat: "Weddings", title: "Sunset Farmhouse" },
  { img: gMehndi, cat: "Mehndi", title: "Pomelo Garlands", tall: true },
];

const CATS: Cat[] = ["All", "Weddings", "Valima", "Mehndi", "Birthdays", "Bridal", "Corporate"];

export function GalleryGrid() {
  const [cat, setCat] = useState<Cat>("All");
  const items = cat === "All" ? ITEMS : ITEMS.filter((i) => i.cat === cat);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-all ${
              cat === c
                ? "bg-maroon text-cream"
                : "border border-maroon/20 text-ink/60 hover:border-gold hover:text-maroon"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.figure
            key={it.title + i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 8) * 0.05 }}
            className={`group relative overflow-hidden rounded-sm bg-ink ${
              it.tall ? "row-span-2" : ""
            }`}
          >
            <img
              src={it.img}
              alt={it.title}
              loading="lazy"
              width={800}
              height={1200}
              className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/0 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold">
                {it.cat}
              </p>
              <p className="mt-1 font-display text-base italic text-cream">{it.title}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  );
}