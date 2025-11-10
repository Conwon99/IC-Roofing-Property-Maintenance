export type Service = {
  title: string;
  description: string;
  features: string[];
  image: string;
  slug: string;
};

export const SERVICES: Service[] = [
  {
    title: "Roof Repairs",
    description: "General repair works on roof structures. Fixing issues with roofs, including leaks and damaged tiles/slates. Professional workmanship to restore your roof's integrity.",
    features: ["Leak repairs", "Damaged tile/slate fixes", "General roof maintenance", "Professional workmanship", "Quality repairs"],
    image: "/Services/Riff Repair..jpg",
    slug: "roof-repairs",
  },
  {
    title: "Rubber Roofing",
    description: "Application of rubber membrane roofing. Use of rubber roofing material for durable, watertight roofing solutions. Rubber roofing is singled out as a specialty service.",
    features: ["Rubber membrane installation", "Durable roofing solutions", "Watertight protection", "Professional application", "Quality materials"],
    image: "/Services/Rubber riffing..jpg",
    slug: "rubber-roofing",
  },
  {
    title: "Chimney Removal",
    description: "Removal of existing chimney structures. Specialty chimney removal work as part of roofing service. Professional and safe chimney removal.",
    features: ["Chimney removal", "Safe removal process", "Professional service", "Complete removal", "Clean finish"],
    image: "/Services/Chimney removal..jpg",
    slug: "chimney-removal",
  },
  {
    title: "Guttering",
    description: "Installation and repair of gutter systems. Gutter works included as part of comprehensive roofing services. Professional guttering solutions.",
    features: ["Gutter installation", "Gutter repairs", "Professional installation", "Quality materials", "Complete gutter service"],
    image: "/Services/gutter.jpg",
    slug: "guttering",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(service => service.slug === slug);
}

export function getServiceSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

