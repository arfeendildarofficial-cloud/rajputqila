import { motion } from "motion/react";
import { Check, Crown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { TIERS, TIER_NOTES } from "@/lib/tiers";

export function TierCards({ compact = false }: { compact?: boolean }) {
  const visible = compact ? TIERS.map((t) => ({ ...t, inclusions: t.inclusions.slice(0, 5) })) : TIERS;
  return (
    <div className="space-y-10">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {visible.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className={`relative flex flex-col overflow-hidden rounded-sm border p-8 transition-all ${
              t.highlight
                ? "border-gold/60 bg-gradient-to-b from-cream to-cream-2 shadow-[var(--shadow-royal)] md:scale-[1.03]"
                : "border-cream/10 bg-ink/95 text-cream hover:border-gold/40"
            }`}
          >
            {t.highlight && (
              <>
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <div className="absolute -right-2 top-6 rotate-12">
                  <Crown className="size-6 text-gold" />
                </div>
              </>
            )}
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.3em] ${
                t.highlight ? "text-gold" : "text-gold/80"
              }`}
            >
              Package · 0{TIERS.findIndex((x) => x.id === t.id) + 1}
            </span>
            <h3
              className={`mt-3 font-display text-3xl italic ${
                t.highlight ? "text-maroon" : "text-cream"
              }`}
            >
              {t.name}
            </h3>
            <p
              className={`mt-1 text-xs ${
                t.highlight ? "text-ink/55" : "text-cream/55"
              }`}
            >
              {t.tagline}
            </p>

            <ul
              className={`mt-8 flex-grow space-y-3 text-[13px] ${
                t.highlight ? "text-ink/75" : "text-cream/70"
              }`}
            >
              {t.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <Check
                    className={`mt-0.5 size-3.5 shrink-0 ${
                      t.highlight ? "text-maroon" : "text-gold"
                    }`}
                  />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className={`mt-8 inline-flex items-center justify-center rounded-sm px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.25em] transition-colors ${
                t.highlight
                  ? "bg-maroon text-cream hover:bg-ink"
                  : "border border-cream/30 text-cream hover:bg-cream hover:text-ink"
              }`}
            >
              Reserve {t.name}
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="rounded-sm border border-maroon/15 bg-cream-2 p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-maroon">
          Pricing Notes
        </p>
        <ul className="grid gap-2 text-sm text-ink/70 md:grid-cols-2">
          {TIER_NOTES.map((n) => (
            <li key={n} className="flex items-start gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" /> {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}