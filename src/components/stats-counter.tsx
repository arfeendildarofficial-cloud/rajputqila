import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

const STATS = [
  { value: 12, suffix: "+", label: "Years of Service" },
  { value: 2400, suffix: "+", label: "Events Catered" },
  { value: 350, suffix: "k", label: "Guests Served" },
  { value: 40, suffix: "+", label: "Venues Across Karachi" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {v.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  return (
    <div className="grid grid-cols-2 gap-px border border-maroon/10 bg-maroon/10 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="bg-cream p-8 text-center">
          <div className="font-display text-5xl text-maroon md:text-6xl">
            <Counter to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}