import { motion } from "motion/react";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    quote:
      "From the marigold-strewn entrance to the Sindhi biryani — every detail at our valima felt royal. The team handled 800 guests like a quiet army.",
    name: "Ayesha & Hamza",
    role: "Wedding · DHA",
  },
  {
    quote:
      "Our annual corporate gala has been with Rajput Qila for three years running. ISO discipline, white-glove service, and food everyone still talks about.",
    name: "Faisal Mehmood",
    role: "CEO, Mehmood Holdings",
  },
  {
    quote:
      "The Diamond decoration package transformed Coral Farmhouse into something out of a Mughal painting. Worth every conversation, every rupee.",
    name: "Saba Tariq",
    role: "Mother of the Bride",
  },
];

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {REVIEWS.map((r, i) => (
        <motion.figure
          key={r.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: i * 0.1 }}
          className="flex flex-col gap-6 rounded-sm border border-maroon/10 bg-cream p-8"
        >
          <div className="flex gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="size-4 fill-current" />
            ))}
          </div>
          <blockquote className="font-display text-lg italic leading-relaxed text-ink/85">
            “{r.quote}”
          </blockquote>
          <figcaption className="mt-auto border-t border-maroon/10 pt-4">
            <div className="font-semibold text-maroon">{r.name}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50">
              {r.role}
            </div>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}