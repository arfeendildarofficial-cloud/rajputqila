import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import heroImg from "@/assets/hero-banquet.jpg";
import dishImg from "@/assets/dish-biryani.jpg";
import { PetalFall } from "./petal-fall";

export function Hero() {
  return (
    <section className="relative flex h-[calc(100svh-5rem)] w-full flex-col justify-center overflow-hidden bg-ink">
      {/* Decorative panels */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 bg-maroon-deep/30 lg:block" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 hidden size-[28rem] rounded-full border border-gold/10 lg:block" />
      <PetalFall count={10} />

      <div className="relative mx-auto grid h-full w-full max-w-7xl items-center gap-5 px-5 pb-5 pt-10 sm:gap-6 sm:px-6 sm:pt-12 md:gap-8 md:py-6 lg:grid-cols-12 lg:gap-12 lg:py-8">
        {/* Left column */}
        <div className="space-y-5 sm:space-y-6 md:space-y-7 lg:col-span-6 lg:space-y-8">

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 md:gap-4"
          >
            <span className="h-px w-8 bg-gold md:w-12" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-gold md:text-[10px] md:tracking-[0.3em]">
              Karachi · Since 2012
            </span>
          </motion.div>

          <h1 className="font-display text-[1.92rem] leading-[0.98] text-cream sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]">
            {["The", "Best", "Event"].map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.08 }}
                className="mr-2 inline-block md:mr-3"
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="italic text-shimmer"
            >
              Management
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="inline-block"
            >
              Company in Karachi
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="max-w-lg text-xs leading-relaxed text-cream/70 sm:text-sm md:text-base lg:text-lg"
          >
            Crafting legendary celebrations with premium catering and impeccable service.
            Your vision, our masterstroke.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5 lg:gap-6"
          >
            <Link
              to="/contact"
              className="rounded-sm border border-gold/30 bg-maroon px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream shadow-lg transition-all hover:bg-maroon-deep hover:shadow-[0_0_30px_-5px_var(--gold)] sm:px-7 sm:py-3.5 md:px-8 md:py-4 md:text-xs md:tracking-[0.22em]"
            >
              Reserve Your Date
            </Link>
            <a
              href="tel:+923322422627"
              className="group flex items-center gap-4 text-cream transition-colors hover:text-gold"
            >
              <span className="grid size-10 place-items-center rounded-full border border-gold/40 transition-all group-hover:bg-gold group-hover:text-ink md:size-12">
                <Phone className="size-4 md:size-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-gold md:text-[10px] md:tracking-[0.25em]">
                  Call Us Now
                </span>
                <span className="text-sm font-semibold md:text-base">+92 332 2422627</span>
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="hidden flex-wrap gap-5 pt-1 sm:flex md:gap-8 md:pt-3"
          >
            {[
              { tag: "HALAL\nCERTIFIED", label: "100% Shariah\nCompliant" },
              { tag: "ISO\n9001", label: "Certified Quality\nStandards" },
            ].map((b) => (
              <div key={b.tag} className="flex items-center gap-3">
                <div className="grid size-10 place-items-center whitespace-pre rounded-full border border-gold/40 text-center text-[7px] font-black leading-tight text-gold md:size-12 md:text-[8px]">
                  {b.tag}
                </div>
                <span className="whitespace-pre font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50 md:text-[10px] md:tracking-[0.2em]">
                  {b.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — framed image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="group relative h-[min(24svh,190px)] w-full max-w-[320px] sm:h-[min(32svh,260px)] sm:max-w-[420px] lg:h-[min(58svh,500px)] lg:max-w-[500px]">
            <div className="pointer-events-none absolute -inset-2 border border-gold/25 transition-transform duration-700 group-hover:scale-105 lg:-inset-4" />

            <div className="relative z-10 size-full overflow-hidden border border-gold/15 bg-ink shadow-2xl">
              <motion.img
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 12, ease: "easeOut" }}
                src={heroImg}
                alt="Rajput Qila signature banquet hall"
                className="size-full object-cover"
              />
              <div className="absolute bottom-3 left-0 z-20 border-l-4 border-gold bg-maroon-deep px-4 py-2 shadow-xl md:bottom-6 md:px-5 md:py-3 lg:bottom-8 lg:px-6 lg:py-4">
                <p className="mb-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-gold md:mb-1 md:text-[10px] md:tracking-[0.2em]">
                  Signature Venue
                </p>
                <p className="font-display text-base text-cream md:text-xl">The Royal Pavilion</p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 z-20 hidden size-40 md:block">
              <div className="size-full border-4 border-ink bg-ink shadow-xl">
                <img
                  src={dishImg}
                  alt="Signature catering plating"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background ghost type */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[15vw] text-cream/[0.03]">
        RAJPUT QILA
      </div>
    </section>
  );
}