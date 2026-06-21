import { Phone } from "lucide-react";

export function StickyCall() {
  return (
    <a
      href="tel:+923322422627"
      aria-label="Call Rajput Qila"
      className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-gold text-ink shadow-2xl ring-2 ring-gold/40 animate-glow transition-transform hover:scale-110 lg:hidden"
    >
      <Phone className="size-6" />
    </a>
  );
}