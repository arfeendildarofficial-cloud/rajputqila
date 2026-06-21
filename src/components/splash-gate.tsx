import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function SplashGate() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      document.body.style.overflow = "";
      setShow(false);
    }, 3400);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [show]);

  const studs = [0, 1, 2, 3, 4];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] overflow-hidden bg-ink"
        >
          {/* warm glow behind the gates */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.72 0.115 80 / 0.35) 0%, transparent 60%)",
            }}
          />

          {/* Left Gate */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: 1.6, delay: 1.6, ease: [0.7, 0, 0.3, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-maroon-deep shadow-[10px_0_40px_rgba(0,0,0,0.7)]"
            style={{ borderRight: "1px solid oklch(0.72 0.115 80 / 0.4)" }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, var(--gold) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-4 border border-gold/20" />
            <div className="absolute inset-8 border border-gold/10" />
            <div className="absolute right-5 top-1/4 flex flex-col gap-10 md:gap-14">
              {studs.map((i) => (
                <div
                  key={i}
                  className="size-2.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, #F1D592 0%, #8B6E32 100%)",
                    boxShadow:
                      "inset 1px 1px 2px rgba(255,255,255,0.4), 2px 2px 4px rgba(0,0,0,0.5)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Gate */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.6, delay: 1.6, ease: [0.7, 0, 0.3, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-maroon-deep shadow-[-10px_0_40px_rgba(0,0,0,0.7)]"
            style={{ borderLeft: "1px solid oklch(0.72 0.115 80 / 0.4)" }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, var(--gold) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-4 border border-gold/20" />
            <div className="absolute inset-8 border border-gold/10" />
            <div className="absolute left-5 top-1/4 flex flex-col gap-10 md:gap-14">
              {studs.map((i) => (
                <div
                  key={i}
                  className="size-2.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, #F1D592 0%, #8B6E32 100%)",
                    boxShadow:
                      "inset 1px 1px 2px rgba(255,255,255,0.4), 2px 2px 4px rgba(0,0,0,0.5)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Central Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 1.6] }}
            transition={{
              duration: 2,
              times: [0, 0.25, 0.75, 1],
              ease: "easeOut",
            }}
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="grid size-28 place-items-center rounded-full border-2 border-gold bg-ink p-2 shadow-2xl md:size-32">
              <div className="grid size-full place-items-center rounded-full border border-gold/40">
                <div className="text-center">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-gold md:text-[10px]">
                    Rajput
                  </p>
                  <div className="mx-auto my-1 h-px w-6 bg-gold" />
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-gold md:text-[10px]">
                    Qila
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tagline under crest */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: [0, 1, 0], y: [8, 0, 0] }}
            transition={{ duration: 2, times: [0, 0.3, 1], ease: "easeOut" }}
            className="absolute left-1/2 top-[calc(50%+90px)] z-10 -translate-x-1/2 whitespace-nowrap text-center md:top-[calc(50%+100px)]"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-cream/70 md:text-[10px]">
              Karachi · Est. 2012
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}