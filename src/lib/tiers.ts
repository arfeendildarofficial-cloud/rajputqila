export type Tier = {
  id: "basic" | "silver" | "golden" | "diamond";
  name: string;
  tagline: string;
  highlight?: boolean;
  inclusions: string[];
};

export const TIERS: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "The Essential Setup",
    inclusions: [
      "Milky chairs & tables",
      "Table covers",
      "General lighting",
      "Carpeting",
      "Standard crockery & cutlery",
      "Buffet setup",
      "Waiters service",
      "Transportation",
      "Theme choice",
      "Generator (charged separately)",
      "Flower arrangements",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    tagline: "The Classic Elegance",
    inclusions: [
      "All Basic inclusions",
      "Wall panelling",
      "Walkway floor design",
      "Family tables",
      "Extra lighting",
      "Sofa lounge (single)",
      "Themed stage backdrop",
      "LED accent lighting",
      "Enhanced floral arrangements",
      "Parking lights",
    ],
  },
  {
    id: "golden",
    name: "Golden",
    tagline: "The Imperial Choice",
    highlight: true,
    inclusions: [
      "All Silver inclusions",
      "Chandeliers",
      "Center trussing",
      "Multiple sofa lounges",
      "DJ sound system",
      "Walkway lamps",
      "Fancy crockery",
      "Full venue carpeting",
      "Premium floral installations",
      "Extra wall panelling",
    ],
  },
  {
    id: "diamond",
    name: "Diamond",
    tagline: "The Royal Experience",
    inclusions: [
      "All Golden inclusions",
      "Full trussing across venue",
      "Glass floor walkway",
      "Designer concept theme",
      "Premium VIP lounges",
      "360° moving-head lighting",
      "Live kitchen stations",
      "Imported florals",
      "Royal entrance arch",
      "Dedicated concierge planner",
    ],
  },
];

export const TIER_NOTES = [
  "Minimum 200 guests required for all package pricing",
  "Below 200 guests, transportation charges apply separately",
  "Club, commission and venue charges billed separately",
  "Generator, special themes and certain decor add-ons charged on actuals",
];