export function SteamParticles({ count = 8 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = 10 + ((i * 83) % 80);
        const delay = (i * 0.7) % 6;
        const tx = ((i * 37) % 60) - 30;
        return (
          <span
            key={i}
            className="absolute bottom-0 block size-20 rounded-full bg-cream/40 blur-2xl animate-steam"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              ["--tx" as never]: `${tx}px`,
            }}
          />
        );
      })}
    </div>
  );
}