export type InspirationCategory =
  | "All"
  | "Wedding"
  | "Birthday"
  | "Debut"
  | "Corporate"
  | "Garden";

export interface EventInspiration {
  id: string;
  title: string;
  category: Exclude<InspirationCategory, "All">;
  venueType: string;
  audience: string;
  palette: string[];
  summary: string;
  elements: {
    furniture: string;
    florals: string;
    lighting: string;
    decor: string;
  };
  imageUrl: string;
  imageAlt: string;
}

export const INSPIRATION_CATEGORIES: InspirationCategory[] = [
  "All",
  "Wedding",
  "Birthday",
  "Debut",
  "Corporate",
  "Garden",
];

export const EVENT_INSPIRATIONS: EventInspiration[] = [
  {
    id: "ivory-conservatory-wedding",
    title: "Ivory Conservatory Wedding",
    category: "Wedding",
    venueType: "Glasshouse & Reception Hall",
    audience: "Professional Planners & Couples",
    palette: ["#F7F6F0", "#9E825B", "#4A5240", "#141414"],
    summary:
      "Long banquet tables dressed in warm ivory linen, framed by airy white delphinium and soft amber candlelight.",
    elements: {
      furniture: "Natural oak cross-back chairs and linen-draped banquet tables",
      florals: "Low meadow runners with garden roses, delphinium, and olive branches",
      lighting: "Warm dimmable string canopies paired with glass hurricane tapers",
      decor: "Deckled-edge menus, brushed brass flatware, and ceramic bud vases",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Elegant wedding reception table with white floral runners and warm candlelight",
  },
  {
    id: "golden-hour-birthday",
    title: "Golden Hour Birthday Dinner",
    category: "Birthday",
    venueType: "Rooftop Terrace & Private Dining",
    audience: "Individuals (18–35) & Family Hosts",
    palette: ["#F7F6F0", "#C89D6C", "#7A5C43", "#242320"],
    summary:
      "A warm evening celebration combining communal dining, terracotta accents, and overhead bistro lighting.",
    elements: {
      furniture: "Trestle dining tables with woven rattan chairs and lounge poufs",
      florals: "Terracotta vessels with cappuccino roses, ranunculus, and eucalyptus",
      lighting: "Overhead warm festoon bulbs with cluster pillar candles",
      decor: "Linen napkins, custom place cards, and minimalist bar backdrop",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Warmly lit evening birthday celebration setup with table florals and glassware",
  },
  {
    id: "champagne-grand-debut",
    title: "Champagne Ballroom Debut",
    category: "Debut",
    venueType: "Hotel Ballroom & Grand Hall",
    audience: "Debutantes, Families & Event Stylists",
    palette: ["#F7F6F0", "#D4B895", "#9E825B", "#141414"],
    summary:
      "A refined 18th-birthday celebration featuring draped stage framing, round guest tables, and warm chandelier ambiance.",
    elements: {
      furniture: "Round banquet tables with champagne chiavari chairs and stage loveseat",
      florals: "Elevated blush and ivory rose centerpieces with trailing greenery",
      lighting: "Warm stage wash, pin-spots on centerpieces, and fairy-light backdrop",
      decor: "Framed welcome mirror, 18-candles pedestal, and gold-rimmed chargers",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Grand ballroom debut setup with warm chandeliers and round banquet tables",
  },
  {
    id: "modern-atelier-corporate",
    title: "Modern Atelier Corporate Gala",
    category: "Corporate",
    venueType: "Contemporary Loft & Conference Hall",
    audience: "Corporate Event Planners",
    palette: ["#141414", "#ECEAE0", "#9E825B", "#5C5952"],
    summary:
      "Architectural lounge groupings and clean staging sightlines tailored for product launches and executive dinners.",
    elements: {
      furniture: "Boucle lounge sofas, matte black cocktail tables, velvet barstools",
      florals: "Monochrome calla lilies and sculptural foliage columns",
      lighting: "Focused warm pin-spots on centerpieces with subtle perimeter uplighting",
      decor: "Minimalist acrylic signage and brushed bronze table numbers",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Contemporary corporate event space with warm architectural lighting and seating",
  },
  {
    id: "botanical-garden-soiree",
    title: "Botanical Garden Soirée",
    category: "Garden",
    venueType: "Outdoor Lawn & Courtyard",
    audience: "Planners & Milestone Hosts",
    palette: ["#F7F6F0", "#6B7B5C", "#9E825B", "#242320"],
    summary:
      "Open-air dining nestled among natural greenery, pairing grounded floral meadows with warm lantern pathways.",
    elements: {
      furniture: "Natural wood dining tables, bentwood chairs, and outdoor lounge seating",
      florals: "Grounded floral meadows and organic compote table arrangements",
      lighting: "Overhead string lights balanced with evening lantern pathways",
      decor: "Stoneware chargers, linen runners, and wooden welcome easel",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Outdoor garden dinner table arrangement with soft natural light and florals",
  },
];
