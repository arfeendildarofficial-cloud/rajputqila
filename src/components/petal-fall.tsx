export function PetalFall({ count = 14 }: { count?: number }) {
  const petals = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((_, i) => {
        const left = (i * 71) % 100;
        const delay = (i * 0.55) % 8;
        const dur = 7 + ((i * 1.3) % 6);
        const dx = ((i * 53) % 120) - 60;
        const size = 8 + ((i * 5) % 10);
        const hue = i % 2 === 0 ? "oklch(0.72 0.18 30)" : "oklch(0.78 0.16 70)";
        return (
          <span
            key={i}
            className="absolute -top-10 block animate-petal"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: hue,
              borderRadius: "60% 0 60% 0",
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              ["--dx" as never]: `${dx}px`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </div>
  );
}