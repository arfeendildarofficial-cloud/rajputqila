import biryani from "@/assets/dish-biryani.jpg";
import kebab from "@/assets/dish-kebab.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import karahi from "@/assets/dish-karahi.jpg";

const DISHES = [
  { img: biryani, name: "Sindhi Biryani", note: "Saffron · Aged Basmati" },
  { img: kebab, name: "Seekh & Tikka", note: "Charcoal Grilled" },
  { img: karahi, name: "Karahi Gosht", note: "Slow-Simmered" },
  { img: dessert, name: "Mithai Platter", note: "Gulab Jamun · Kheer" },
  { img: biryani, name: "Chicken Pulao", note: "Stock-Steamed" },
  { img: kebab, name: "Bihari Boti", note: "Hand-Pounded" },
  { img: karahi, name: "Mutton Nihari", note: "Overnight Stew" },
  { img: dessert, name: "Shahi Tukda", note: "Rose · Pistachio" },
];

export function DishMarquee() {
  const row = [...DISHES, ...DISHES];
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream">
      <div className="mb-12 px-6 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold">
          The Royal Kitchen
        </span>
        <h2 className="mt-3 font-display text-4xl italic text-cream md:text-5xl">
          A taste of the qila.
        </h2>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink to-transparent" />

        <div className="flex w-max animate-marquee gap-6 [animation-duration:50s]">
          {row.map((d, i) => (
            <div key={i} className="group relative h-72 w-64 shrink-0 overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                loading="lazy"
                width={400}
                height={400}
                className="size-full object-cover grayscale-[10%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-xl italic text-cream">{d.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-gold/80">
                  {d.note}
                </p>
              </div>
              <span className="absolute left-4 top-4 grid size-8 place-items-center rounded-full border border-gold/40 font-mono text-[10px] text-gold">
                {String((i % DISHES.length) + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}