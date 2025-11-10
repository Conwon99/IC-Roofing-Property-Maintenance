export type Service = {
  title: string;
  description: string;
  features: string[];
  image: string;
  slug: string;
};

export const SERVICES: Service[] = [
  {
    title: "New Roofs & Re-roofs",
    description: "Complete roof installations and full re-roofs with quality materials and professional finish.",
    features: [
      "Full strip & relay",
      "Tiled & slated roofs",
      "Boarding, felt & battens",
      "Fast turnaround"
    ],
    image: "/Services/reroof.jpg",
    slug: "new-roofs-re-roofs",
  },
  {
    title: "Roof Repairs",
    description: "Fast, reliable repairs for leaks, storm damage, and broken tiles.",
    features: [
      "Leak detection & fixing",
      "Storm damage repairs",
      "Tile & slate replacement",
      "Insurance work"
    ],
    image: "/Services/Roof Repair.jpg",
    slug: "roof-repairs",
  },
  {
    title: "Emergency Roofing",
    description: "24/7 emergency call-outs for urgent roofing problems — always open.",
    features: [
      "Same-day attendance",
      "Storm damage response",
      "Temporary weatherproofing",
      "Available anytime"
    ],
    image: "/Services/pexels-clement-proust-363898785-31763541.jpg",
    slug: "emergency-roofing",
  },
  {
    title: "Moss Removal & Roof Cleaning",
    description: "Professional roof cleaning and moss treatment to extend roof lifespan.",
    features: [
      "Moss & algae removal",
      "High-pressure cleaning",
      "Gutter clearing",
      "Preventative treatments"
    ],
    image: "/Services/gutter.jpg",
    slug: "moss-removal-roof-cleaning",
  },
  {
    title: "Re-pointing",
    description: "Expert mortar re-pointing for ridges, verges, and brickwork to prevent leaks and structural decay.",
    features: [
      "Ridge & verge re-pointing",
      "Brick & stone mortar renewal",
      "Weatherproofing",
      "Long-lasting repairs"
    ],
    image: "/Services/Repointing-and-brick-restoration-1.jpg",
    slug: "re-pointing",
  },
  {
    title: "Chimney Work",
    description: "Comprehensive chimney repairs, maintenance, and safety installations.",
    features: [
      "Chimney repairs & rebuilds",
      "Lead flashing work",
      "Bird comb installation",
      "Cowl fitting"
    ],
    image: "/Services/chimneyj.jpg",
    slug: "chimney-work",
  },
  {
    title: "Minor Repairs",
    description: "Quick fixes for small roofing issues to prevent bigger problems.",
    features: [
      "Loose tile repairs",
      "Small leak fixes",
      "Gutter repairs",
      "Flashing adjustments"
    ],
    image: "/Services/Riff Repair..jpg",
    slug: "minor-repairs",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(service => service.slug === slug);
}

export function getAllServices(): Service[] {
  return SERVICES;
}

